(function () {
  'use strict';

  const CITIES = ['深圳', '广州', '东莞', '珠海', '中山'];
  const THEME_KEY = 'musical-shows:theme:v1';
  const STATE_KEY = 'musical-shows:state:v1';
  const WISH_KEY = 'musical-shows:wishlist:v1';
  const CUSTOM_KEY = 'musical-shows:custom:v1';
  const CLEARED_KEY = 'musical-shows:cleared:v1';

  const SAMPLE = normalizeList(window.MUSICAL_SHOWS || []);

  const el = {
    cityChecks: document.getElementById('cityChecks'),
    theaterList: document.getElementById('theaterList'),
    dateFrom: document.getElementById('dateFrom'),
    dateTo: document.getElementById('dateTo'),
    hidePast: document.getElementById('hidePast'),
    keyword: document.getElementById('keyword'),
    onlyChecked: document.getElementById('onlyChecked'),
    status: document.getElementById('status'),
    tbody: document.getElementById('showTbody'),
    empty: document.getElementById('empty'),
    btnTheme: document.getElementById('btnTheme'),
    btnCitiesAll: document.getElementById('btnCitiesAll'),
    btnCitiesNone: document.getElementById('btnCitiesNone'),
    btnTheatersAll: document.getElementById('btnTheatersAll'),
    btnTheatersNone: document.getElementById('btnTheatersNone'),
    btnExportWish: document.getElementById('btnExportWish'),
    btnClearWish: document.getElementById('btnClearWish'),
    btnData: document.getElementById('btnData'),
    dataDialog: document.getElementById('dataDialog'),
    btnImport: document.getElementById('btnImport'),
    fileInput: document.getElementById('fileInput'),
    btnExportAll: document.getElementById('btnExportAll'),
    btnReset: document.getElementById('btnReset')
  };

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (err) {
      return fallback;
    }
  }

  function store(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* 隐私模式等情况下写不进去，页面仍可正常使用 */
    }
  }

  function normalizeTime(value) {
    const raw = String(value == null ? '' : value).trim();
    if (!raw || /^(不确定|待定|tbd)$/i.test(raw)) return '不确定';
    const m = /^(\d{1,2})[:：](\d{2})$/.exec(raw);
    if (m) return String(Number(m[1])).padStart(2, '0') + ':' + m[2];
    return raw;
  }

  function normalizeList(list) {
    if (!Array.isArray(list)) return [];
    return list
      .filter(function (x) { return x && typeof x === 'object' && x.title && x.city; })
      .map(function (x, i) {
        const date = typeof x.date === 'string' && x.date
          ? x.date
          : (typeof x.start === 'string' ? x.start : '');
        return {
          id: String(x.id || ('custom-' + i + '-' + date)),
          title: String(x.title).trim(),
          city: String(x.city).trim(),
          theater: String(x.theater || '').trim(),
          date: date,
          time: normalizeTime(x.time),
          cast: Array.isArray(x.cast) ? x.cast.join('、') : String(x.cast || '').trim(),
          note: String(x.note || '').trim()
        };
      })
      .filter(function (x) { return CITIES.indexOf(x.city) !== -1; });
  }

  function allShows() {
    const cleared = new Set(readStore(CLEARED_KEY, []));
    const custom = readStore(CUSTOM_KEY, []);
    return SAMPLE.filter(function (s) { return !cleared.has(s.id); }).concat(normalizeList(custom));
  }

  // ---------- 状态 ----------
  const saved = readStore(STATE_KEY, {});
  const savedCities = Array.isArray(saved.cities) ? saved.cities.slice() : CITIES.slice();
  // 旧版本保存的筛选状态：后新增的城市默认勾选，避免老用户看不到新城市
  if (saved.citiesVersion !== 3 && savedCities.length) {
    ['珠海', '中山'].forEach(function (city) {
      if (savedCities.indexOf(city) === -1) savedCities.push(city);
    });
  }
  const state = {
    cities: new Set(savedCities),
    theaters: new Set(Array.isArray(saved.theaters) ? saved.theaters : []),
    dateFrom: saved.dateFrom || '',
    dateTo: saved.dateTo || '',
    keyword: saved.keyword || '',
    hidePast: saved.hidePast !== false,
    onlyChecked: !!saved.onlyChecked
  };
  const wishlist = new Set(readStore(WISH_KEY, []));

  function saveState() {
    store(STATE_KEY, {
      cities: Array.from(state.cities),
      citiesVersion: 3,
      theaters: Array.from(state.theaters),
      dateFrom: state.dateFrom,
      dateTo: state.dateTo,
      keyword: state.keyword,
      hidePast: state.hidePast,
      onlyChecked: state.onlyChecked
    });
  }

  // ---------- 日期工具 ----------
  function toDate(str) {
    if (!str) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
    if (!m) return null;
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  }

  function fmt(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function todayStr() {
    return fmt(new Date());
  }

  function addDays(dateStr, n) {
    const d = toDate(dateStr) || new Date();
    d.setDate(d.getDate() + n);
    return fmt(d);
  }

  function isTimeKnown(time) {
    return !!time && time !== '不确定' && time !== '-';
  }

  const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  function weekdayOf(dateStr) {
    const d = toDate(dateStr);
    return d ? WEEKDAYS[d.getDay()] : '';
  }

  function timeSortKey(time) {
    return isTimeKnown(time) ? time : '99:99';
  }

  // ---------- 渲染筛选器 ----------
  function theaterKey(city, theater) {
    return city + '|' + theater;
  }

  function renderCityChecks() {
    el.cityChecks.innerHTML = '';
    CITIES.forEach(function (city) {
      const wrap = document.createElement('span');
      wrap.className = 'chip';
      wrap.dataset.city = city;
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.id = 'city-' + city;
      input.checked = state.cities.has(city);
      input.addEventListener('change', function () {
        if (input.checked) state.cities.add(city); else state.cities.delete(city);
        render();
      });
      const label = document.createElement('label');
      label.htmlFor = input.id;
      const dot = document.createElement('span');
      dot.className = 'dot';
      label.appendChild(dot);
      label.appendChild(document.createTextNode(city));
      wrap.appendChild(input);
      wrap.appendChild(label);
      el.cityChecks.appendChild(wrap);
    });
  }

  function renderTheaters() {
    const shows = allShows();
    const groups = {};
    CITIES.forEach(function (c) { groups[c] = new Set(); });
    shows.forEach(function (s) {
      if (s.theater && groups[s.city]) groups[s.city].add(s.theater);
    });

    el.theaterList.innerHTML = '';
    CITIES.forEach(function (city) {
      if (!groups[city].size) return;
      const names = Array.from(groups[city]).sort(function (a, b) { return a.localeCompare(b, 'zh-CN'); });

      const group = document.createElement('div');
      group.className = 'theater-group';
      group.dataset.city = city;

      const head = document.createElement('div');
      head.className = 'theater-group-head';
      head.textContent = city;
      const clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.className = 'theater-group-clear';
      clearBtn.textContent = '仅此城全部';
      clearBtn.title = '只看 ' + city + ' 的全部剧院';
      clearBtn.addEventListener('click', function () {
        // 只看这个城市的全部剧院
        state.cities = new Set([city]);
        state.theaters = new Set();
        renderCityChecks();
        render();
      });
      head.appendChild(clearBtn);

      const options = document.createElement('div');
      options.className = 'theater-options';

      names.forEach(function (name) {
        const key = theaterKey(city, name);
        const check = document.createElement('span');
        check.className = 'theater-check';
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.id = 'th-' + key;
        input.checked = state.theaters.has(key);
        input.disabled = !state.cities.has(city);
        input.addEventListener('change', function () {
          if (input.checked) state.theaters.add(key); else state.theaters.delete(key);
          render();
        });
        const label = document.createElement('label');
        label.htmlFor = input.id;
        label.textContent = name;
        check.appendChild(input);
        check.appendChild(label);
        options.appendChild(check);
      });

      group.appendChild(head);
      group.appendChild(options);
      el.theaterList.appendChild(group);
    });
  }

  // ---------- 过滤与排序 ----------
  function getVisibleShows() {
    const today = todayStr();
    const kw = state.keyword.trim().toLowerCase();
    const from = state.dateFrom;
    const to = state.dateTo;

    return allShows()
      .filter(function (s) {
        if (!state.cities.has(s.city)) return false;
        if (state.theaters.size && s.theater && !state.theaters.has(theaterKey(s.city, s.theater))) return false;
        if (state.hidePast && s.date && s.date < today) return false;
        if (from && s.date && s.date < from) return false;
        if (to && s.date && s.date > to) return false;
        if (state.onlyChecked && !wishlist.has(s.id)) return false;
        if (kw) {
          const hay = (s.title + ' ' + s.theater + ' ' + s.cast + ' ' + s.note + ' ' + s.city + ' ' + s.date + ' ' + s.time).toLowerCase();
          if (hay.indexOf(kw) === -1) return false;
        }
        return true;
      })
      .sort(function (a, b) {
        return a.date.localeCompare(b.date)
          || timeSortKey(a.time).localeCompare(timeSortKey(b.time))
          || a.title.localeCompare(b.title, 'zh-CN');
      });
  }

  // ---------- 渲染列表 ----------
  function render() {
    renderTheaters();

    const today = todayStr();
    const shows = getVisibleShows();
    el.tbody.innerHTML = '';

    const frag = document.createDocumentFragment();
    shows.forEach(function (s) {
      const tr = document.createElement('tr');
      tr.className = 'show-row' + (wishlist.has(s.id) ? ' want' : '') + (s.date && s.date < today ? ' is-past' : '');
      tr.dataset.id = s.id;

      const tdCheck = document.createElement('td');
      tdCheck.className = 'col-check';
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.className = 'want-box';
      box.checked = wishlist.has(s.id);
      box.setAttribute('aria-label', '想看：' + s.title);
      box.addEventListener('click', function (e) { e.stopPropagation(); });
      box.addEventListener('change', function () {
        if (box.checked) wishlist.add(s.id); else wishlist.delete(s.id);
        store(WISH_KEY, Array.from(wishlist));
        tr.classList.toggle('want', box.checked);
        if (state.onlyChecked) render(); else updateStatus(shows.length);
      });
      tdCheck.appendChild(box);

      const tdDate = document.createElement('td');
      tdDate.className = 'col-date';
      const main = document.createElement('div');
      main.className = 'date-main';
      main.textContent = s.date || '待定';
      const weekday = weekdayOf(s.date);
      if (weekday) {
        const wdSpan = document.createElement('span');
        wdSpan.className = 'date-weekday';
        wdSpan.textContent = weekday;
        main.appendChild(wdSpan);
      }
      if (s.date && s.date < today) {
        const tag = document.createElement('span');
        tag.className = 'date-past-tag';
        tag.textContent = '已结束';
        main.appendChild(tag);
      }
      tdDate.appendChild(main);

      const tdTime = document.createElement('td');
      tdTime.className = 'col-time';
      const timeText = document.createElement('span');
      const timeKnown = isTimeKnown(s.time);
      timeText.className = 'time-text' + (timeKnown ? '' : ' time-tbd');
      timeText.textContent = timeKnown ? s.time : (s.time || '不确定');
      tdTime.appendChild(timeText);

      const tdTitle = document.createElement('td');
      tdTitle.className = 'col-title';
      const tMain = document.createElement('div');
      tMain.className = 'title-main';
      tMain.textContent = s.title;
      tdTitle.appendChild(tMain);
      if (s.note) {
        const tNote = document.createElement('div');
        tNote.className = 'title-note';
        tNote.textContent = s.note;
        tdTitle.appendChild(tNote);
      }

      const tdCity = document.createElement('td');
      tdCity.className = 'col-city';
      const cityTag = document.createElement('span');
      cityTag.className = 'city-tag';
      cityTag.dataset.city = s.city;
      cityTag.textContent = s.city;
      tdCity.appendChild(cityTag);

      const tdTheater = document.createElement('td');
      tdTheater.className = 'col-theater theater-name';
      tdTheater.textContent = s.theater || '—';

      const tdCast = document.createElement('td');
      tdCast.className = 'col-cast cast-text';
      tdCast.textContent = s.cast || '';
      if (!s.cast) {
        const emptyCast = document.createElement('span');
        emptyCast.className = 'cast-empty';
        emptyCast.textContent = '待公布';
        tdCast.appendChild(emptyCast);
      }

      tr.appendChild(tdCheck);
      tr.appendChild(tdDate);
      tr.appendChild(tdTime);
      tr.appendChild(tdTitle);
      tr.appendChild(tdCity);
      tr.appendChild(tdTheater);
      tr.appendChild(tdCast);
      frag.appendChild(tr);
    });

    el.tbody.appendChild(frag);
    el.empty.hidden = shows.length > 0;
    updateStatus(shows.length);
    saveState();
  }

  function updateStatus(visibleCount) {
    const map = allShowsMap();
    let wantCount = 0;
    wishlist.forEach(function (id) { if (map[id]) wantCount += 1; });
    el.status.innerHTML =
      '<span class="status-item">显示 <b>' + visibleCount + '</b> 场</span>' +
      '<span class="status-item status-want">已选想看 <b>' + wantCount + '</b> 场</span>';
  }

  // ---------- 事件绑定 ----------
  function bindEvents() {
    [el.dateFrom, el.dateTo, el.hidePast, el.onlyChecked].forEach(function (input) {
      input.addEventListener('change', function () {
        if (input === el.dateFrom) state.dateFrom = input.value;
        if (input === el.dateTo) state.dateTo = input.value;
        if (input === el.hidePast) state.hidePast = input.checked;
        if (input === el.onlyChecked) state.onlyChecked = input.checked;
        render();
      });
    });

    el.keyword.addEventListener('input', function () {
      state.keyword = el.keyword.value;
      render();
    });

    document.querySelectorAll('.range-preset').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const preset = btn.dataset.preset;
        if (preset === 'all') {
          state.dateFrom = '';
          state.dateTo = '';
        } else {
          const days = Number(preset.replace('d', '')) || 30;
          state.dateFrom = todayStr();
          state.dateTo = addDays(todayStr(), days);
        }
        el.dateFrom.value = state.dateFrom;
        el.dateTo.value = state.dateTo;
        render();
      });
    });

    el.btnCitiesAll.addEventListener('click', function () {
      state.cities = new Set(CITIES);
      renderCityChecks();
      render();
    });
    el.btnCitiesNone.addEventListener('click', function () {
      state.cities = new Set();
      renderCityChecks();
      render();
    });
    el.btnTheatersAll.addEventListener('click', function () {
      const shows = allShows();
      state.theaters = new Set(
        shows.filter(function (s) { return state.cities.has(s.city) && s.theater; })
          .map(function (s) { return theaterKey(s.city, s.theater); })
      );
      render();
    });
    el.btnTheatersNone.addEventListener('click', function () {
      state.theaters = new Set();
      render();
    });

    el.btnExportWish.addEventListener('click', exportWishlist);
    el.btnClearWish.addEventListener('click', function () {
      if (!wishlist.size) return;
      if (!window.confirm('确定清空所有「想看」标记吗？')) return;
      wishlist.clear();
      store(WISH_KEY, []);
      render();
    });

    // 弹窗通用关闭
    document.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const dlg = btn.closest('dialog');
        if (dlg) dlg.close();
      });
    });

    el.btnData.addEventListener('click', function () {
      el.dataDialog.showModal();
    });

    el.btnImport.addEventListener('click', function () {
      el.fileInput.value = '';
      el.fileInput.click();
    });

    el.fileInput.addEventListener('change', function () {
      const file = el.fileInput.files && el.fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const list = Array.isArray(parsed) ? parsed : parsed.shows;
          const clean = normalizeList(list);
          if (!clean.length) throw new Error('没有识别到有效剧目');
          store(CUSTOM_KEY, clean);
          store(CLEARED_KEY, SAMPLE.map(function (s) { return s.id; }));
          el.dataDialog.close();
          render();
        } catch (err) {
          window.alert('导入失败：JSON 格式不正确，需要是剧目数组（含 title / city / date 字段）。');
        }
      };
      reader.readAsText(file, 'utf-8');
    });

    el.btnExportAll.addEventListener('click', function () {
      const data = allShows().map(function (s) {
        return s;
      });
      download('音乐剧排期.json', JSON.stringify(data, null, 2), 'application/json');
    });

    el.btnReset.addEventListener('click', function () {
      if (!window.confirm('恢复默认数据会删除你本地导入的剧目（想看标记保留），确定继续？')) return;
      try {
        localStorage.removeItem(CUSTOM_KEY);
        localStorage.removeItem(CLEARED_KEY);
      } catch (err) { /* ignore */ }
      el.dataDialog.close();
      render();
    });

    // 主题
    el.btnTheme.addEventListener('click', function () {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      store(THEME_KEY, next);
      el.btnTheme.textContent = next === 'dark' ? '浅色' : '深浅色';
    });
  }

  // ---------- 导出 ----------
  function allShowsMap() {
    const map = {};
    allShows().forEach(function (s) { map[s.id] = s; });
    return map;
  }

  function csvCell(value) {
    const text = String(value == null ? '' : value);
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function exportWishlist() {
    const map = allShowsMap();
    const wanted = [];
    wishlist.forEach(function (id) {
      if (map[id]) wanted.push(map[id]);
    });
    if (!wanted.length) {
      window.alert('还没有勾选「想看」的剧目。');
      return;
    }
    wanted.sort(function (a, b) {
      return a.date.localeCompare(b.date) || timeSortKey(a.time).localeCompare(timeSortKey(b.time));
    });
    const header = ['日期', '开场时间', '剧目名称', '城市', '剧院', '卡司', '备注'];
    const lines = [header.map(csvCell).join(',')];
    wanted.forEach(function (s) {
      lines.push([s.date, s.time, s.title, s.city, s.theater, s.cast, s.note].map(csvCell).join(','));
    });
    download('想看音乐剧清单.csv', '\ufeff' + lines.join('\r\n'), 'text/csv;charset=utf-8');
  }

  function download(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // ---------- 启动 ----------
  function init() {
    const theme = readStore(THEME_KEY, null) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
    el.btnTheme.textContent = theme === 'dark' ? '浅色' : '深浅色';

    el.dateFrom.value = state.dateFrom;
    el.dateTo.value = state.dateTo;
    el.hidePast.checked = state.hidePast;
    el.onlyChecked.checked = state.onlyChecked;
    el.keyword.value = state.keyword;

    // 二维码图片缺失时隐藏占位，避免出现裂图
    const footerQr = document.getElementById('footerQr');
    if (footerQr) {
      const qrImg = footerQr.querySelector('img');
      if (qrImg) {
        qrImg.addEventListener('error', function () { footerQr.classList.add('is-missing'); });
        if (qrImg.complete && qrImg.naturalWidth === 0) footerQr.classList.add('is-missing');
      }
    }

    // 清理已不存在的想看标记（例如数据文件更新后旧 id 失效）
    const validIds = new Set(allShows().map(function (s) { return s.id; }));
    let wishChanged = false;
    wishlist.forEach(function (id) {
      if (!validIds.has(id)) {
        wishlist.delete(id);
        wishChanged = true;
      }
    });
    if (wishChanged) store(WISH_KEY, Array.from(wishlist));

    renderCityChecks();
    bindEvents();
    render();
  }

  init();
})();
