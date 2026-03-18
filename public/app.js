const STORAGE_KEY = 'dnevnik2-static-demo'
const TODAY = new Date('2026-03-18T09:00:00')

const seed = {
  schools: [
    { id: 'school-1', name: 'Школа №17' },
    { id: 'school-2', name: 'Лицей «Парус»' },
  ],
  admins: [{ id: 'admin-1', role: 'admin', name: 'Анна Администратор', email: 'admin@dnevnik.local', schoolId: 'school-1' }],
  teachers: [
    { id: 'teacher-1', role: 'teacher', name: 'Ирина Ковалёва', email: 'teacher@dnevnik.local', schoolId: 'school-1', classIds: ['class-7a', 'class-8b'] },
    { id: 'teacher-2', role: 'teacher', name: 'Олег Миронов', email: 'history@dnevnik.local', schoolId: 'school-1', classIds: ['class-7a'] },
  ],
  students: [
    { id: 'student-1', role: 'student', name: 'Мария Смирнова', email: 'student@dnevnik.local', schoolId: 'school-1', classId: 'class-7a' },
    { id: 'student-2', role: 'student', name: 'Дмитрий Волков', email: 'd.volkov@dnevnik.local', schoolId: 'school-1', classId: 'class-7a' },
    { id: 'student-3', role: 'student', name: 'Екатерина Белова', email: 'e.belova@dnevnik.local', schoolId: 'school-1', classId: 'class-8b' },
  ],
  classes: [
    { id: 'class-7a', schoolId: 'school-1', name: '7А', year: 2025, curatorTeacherId: 'teacher-1' },
    { id: 'class-8b', schoolId: 'school-1', name: '8Б', year: 2025, curatorTeacherId: 'teacher-1' },
  ],
  subjects: [
    { id: 'subject-algebra', name: 'Алгебра', teacherId: 'teacher-1' },
    { id: 'subject-geometry', name: 'Геометрия', teacherId: 'teacher-1' },
    { id: 'subject-history', name: 'История', teacherId: 'teacher-2' },
  ],
  lessons: [
    { id: 'lesson-1', classId: 'class-7a', subjectId: 'subject-algebra', teacherId: 'teacher-1', date: '2026-03-16', start: '08:30', end: '09:15', topic: 'Квадратные уравнения', room: '203' },
    { id: 'lesson-2', classId: 'class-7a', subjectId: 'subject-history', teacherId: 'teacher-2', date: '2026-03-17', start: '10:15', end: '11:00', topic: 'Петровские реформы', room: '115' },
    { id: 'lesson-3', classId: 'class-7a', subjectId: 'subject-algebra', teacherId: 'teacher-1', date: '2026-03-18', start: '08:30', end: '09:15', topic: 'Практика по уравнениям', room: '203' },
    { id: 'lesson-4', classId: 'class-8b', subjectId: 'subject-geometry', teacherId: 'teacher-1', date: '2026-03-19', start: '11:15', end: '12:00', topic: 'Площади фигур', room: '207' },
    { id: 'lesson-5', classId: 'class-7a', subjectId: 'subject-algebra', teacherId: 'teacher-1', date: '2026-03-20', start: '09:25', end: '10:10', topic: 'Контрольная работа', room: '203' },
  ],
  grades: [
    { id: 'grade-1', studentId: 'student-1', lessonId: 'lesson-1', subjectId: 'subject-algebra', value: '5', date: '2026-03-16', comment: 'Отличная работа' },
    { id: 'grade-2', studentId: 'student-1', lessonId: 'lesson-2', subjectId: 'subject-history', value: '4', date: '2026-03-17', comment: 'Хороший ответ' },
    { id: 'grade-3', studentId: 'student-1', lessonId: 'lesson-3', subjectId: 'subject-algebra', value: '3', date: '2026-03-18', comment: 'Повторить формулы' },
    { id: 'grade-4', studentId: 'student-2', lessonId: 'lesson-1', subjectId: 'subject-algebra', value: '4', date: '2026-03-16' },
    { id: 'grade-5', studentId: 'student-2', lessonId: 'lesson-3', subjectId: 'subject-algebra', value: '5', date: '2026-03-18' },
  ],
  attendance: [
    { id: 'att-1', studentId: 'student-1', lessonId: 'lesson-1', subjectId: 'subject-algebra', status: 'p', date: '2026-03-16' },
    { id: 'att-2', studentId: 'student-1', lessonId: 'lesson-2', subjectId: 'subject-history', status: 'l', date: '2026-03-17', comment: 'Опоздание на 10 минут' },
    { id: 'att-3', studentId: 'student-1', lessonId: 'lesson-3', subjectId: 'subject-algebra', status: 'a', date: '2026-03-18', comment: 'Справка ожидается' },
    { id: 'att-4', studentId: 'student-2', lessonId: 'lesson-1', subjectId: 'subject-algebra', status: 'p', date: '2026-03-16' },
    { id: 'att-5', studentId: 'student-2', lessonId: 'lesson-3', subjectId: 'subject-algebra', status: 'p', date: '2026-03-18' },
  ],
  homework: [
    { id: 'hw-1', lessonId: 'lesson-1', subjectId: 'subject-algebra', title: '№ 145, 147', description: 'Решить задачи и подготовить пример у доски.', dueDate: '2026-03-19' },
    { id: 'hw-2', lessonId: 'lesson-2', subjectId: 'subject-history', title: 'Мини-эссе', description: 'Кратко описать две реформы Петра I.', dueDate: '2026-03-21' },
  ],
}

const state = {
  store: JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || structuredClone(seed),
  currentUser: null,
  activeNav: 'dashboard',
  weekShift: 0,
  selectedLessonId: null,
}

const navByRole = { admin: ['admin'], teacher: ['dashboard', 'classes', 'schedule', 'grades', 'homework'], student: ['dashboard', 'schedule', 'grades', 'homework'] }
const navTitle = { dashboard: 'Главная', admin: 'Админка', classes: 'Мои классы', schedule: 'Расписание', grades: 'Оценки', homework: 'Домашние задания' }
const roleTitle = { admin: 'администратор', teacher: 'учитель', student: 'ученик/родитель' }
const loginOptions = [
  { email: 'admin@dnevnik.local', label: 'Администратор' },
  { email: 'teacher@dnevnik.local', label: 'Учитель' },
  { email: 'student@dnevnik.local', label: 'Ученик/родитель' },
]

const app = document.getElementById('app')

function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.store)) }
function uid(prefix) { return `${prefix}-${Math.random().toString(36).slice(2, 8)}` }
function formatDate(value) { return new Date(value).toLocaleDateString('ru-RU', { day: '2-digit', month: 'long' }) }
function iso(date) { return date.toISOString().slice(0, 10) }
function average(grades) { if (!grades.length) return '—'; return (grades.reduce((s, g) => s + Number(g.value), 0) / grades.length).toFixed(2) }
function findSubject(id) { return state.store.subjects.find((item) => item.id === id) }
function findClass(id) { return state.store.classes.find((item) => item.id === id) }
function findTeacher(id) { return state.store.teachers.find((item) => item.id === id) }
function allUsers() { return [...state.store.admins, ...state.store.teachers, ...state.store.students] }
function weekRange(shift = 0) { const d = new Date(TODAY); d.setDate(d.getDate() + shift * 7); const offset = (d.getDay() + 6) % 7; const start = new Date(d); start.setDate(d.getDate() - offset); const end = new Date(start); end.setDate(start.getDate() + 6); return { start, end } }
function weeklyLessons() { const { start, end } = weekRange(state.weekShift); const s = iso(start), e = iso(end); return state.store.lessons.filter((lesson) => lesson.date >= s && lesson.date <= e) }

function render() {
  app.innerHTML = state.currentUser ? layout() : loginPage()
  bindEvents()
}

function loginPage() {
  return `<div class="login"><section class="page stack"><div class="eyebrow">Готовый фронтенд • демо-вход по учётной записи</div><h1>Система управления образованием «Электронный дневник»</h1><p class="muted">Роль не выбирается вручную: доступ определяется логином. Есть отдельная авторизация, админка, кабинет учителя и кабинет ученика/родителя.</p><label class="stack"><span>Демо-аккаунт</span><select id="loginSelect">${loginOptions.map((o) => `<option value="${o.email}">${o.label} — ${o.email}</option>`).join('')}</select></label><button data-action="login">Войти</button></section><section class="page"><div class="grid cards">${stat('Админка', 'Школы и учителя', 'Создание и удаление прямо из интерфейса')}${stat('Учитель', 'Журнал урока', 'Оценки и посещаемость в одной панели')}${stat('Ученик', 'Личный обзор', 'Оценки и статусы p/l/a вместе')}${stat('Расписание', 'Неделя', 'Переключение назад и вперёд')}</div></section></div>`
}

function layout() {
  const user = state.currentUser
  return `<div class="app-shell"><aside class="sidebar"><div><div class="brand">Электронный дневник</div><div class="muted">Вход как ${roleTitle[user.role]}</div></div><nav class="nav">${navByRole[user.role].map((item) => `<button class="${state.activeNav === item ? 'active' : ''}" data-nav="${item}">${navTitle[item]}</button>`).join('')}</nav><div class="user-box"><strong>${user.name}</strong><span>${user.email}</span><button class="secondary" data-action="logout">Выйти</button></div></aside><main class="content">${renderPage()}</main></div>`
}

function renderPage() {
  const role = state.currentUser.role
  if (role === 'admin') return adminPage()
  if (state.activeNav === 'dashboard') return dashboardPage()
  if (state.activeNav === 'classes') return classesPage()
  if (state.activeNav === 'schedule') return schedulePage()
  if (state.activeNav === 'grades') return gradesPage()
  if (state.activeNav === 'homework') return homeworkPage()
  return ''
}

function dashboardPage() {
  const user = state.currentUser
  if (user.role === 'teacher') {
    const teacherClasses = state.store.classes.filter((c) => user.classIds.includes(c.id))
    const lessons = state.store.lessons.filter((l) => l.teacherId === user.id)
    const hw = state.store.homework.filter((h) => state.store.lessons.find((l) => l.id === h.lessonId)?.teacherId === user.id)
    const grades = state.store.grades.filter((g) => lessons.some((l) => l.id === g.lessonId))
    return `<section class="page"><div class="header"><div><h2>Главная</h2><p class="muted">Фокус только на данных учителя: без «пропусков за неделю» и без «новых ДЗ».</p></div></div><div class="grid cards">${stat('Мои классы', teacherClasses.length, teacherClasses.map((c) => c.name).join(', ') || '—')}${stat('Уроки на неделе', lessons.filter((l) => l.date >= '2026-03-16' && l.date <= '2026-03-22').length, 'Текущая учебная неделя')}${stat('Домашние задания', hw.length, 'Все ваши опубликованные ДЗ')}${stat('Выставлено оценок', grades.length, 'По урокам разных классов')}</div></section>`
  }
  const cls = findClass(user.classId)
  const lessons = state.store.lessons.filter((l) => l.classId === user.classId)
  const grades = state.store.grades.filter((g) => g.studentId === user.id)
  const hw = state.store.homework.filter((h) => state.store.lessons.find((l) => l.id === h.lessonId)?.classId === user.classId)
  const next = lessons.filter((l) => l.date >= iso(TODAY)).sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start))[0]
  return `<section class="page"><div class="header"><div><h2>Главная</h2><p class="muted">Краткий, но полезный обзор по разделам для ученика/родителя.</p></div></div><div class="grid cards">${stat('Мой класс', cls?.name || '—', 'Класс всегда виден на главной')}${stat('Оценки за неделю', grades.filter((g) => g.date >= '2026-03-16').length, 'Свежие результаты за текущую неделю')}${stat('Домашние задания', hw.length, 'Все активные задания класса')}${stat('Следующий урок', next ? `${findSubject(next.subjectId)?.name || 'Урок'}` : 'Нет уроков', next ? formatDate(next.date) : 'Свободно')}</div><div class="grid two"><div class="panel"><h3>Что важно сегодня</h3><ul class="bullet"><li>Переключайте недели на странице расписания.</li><li>На странице «Оценки» посещаемость объединена с журналом и показана буквами p / l / a.</li><li>Подсказка с датой появляется при наведении на каждую оценку или статус.</li></ul></div><div class="panel"><h3>Быстрый обзор</h3><div class="stack"><span class="tag">Расписание только по неделям</span><span class="tag">Только мои оценки</span><span class="tag">Только мои задания и посещаемость</span></div></div></div></section>`
}

function adminPage() {
  return `<section class="page"><div class="header"><div><h2>Админка</h2><p class="muted">Администратору доступна только эта страница. Можно создавать и удалять школы и учителей. Учителя создаются только внутри существующей школы.</p></div></div><div class="grid two"><div class="panel stack"><h3>Школы</h3><form id="schoolForm" class="stack"><input name="name" placeholder="Название школы" required /><button>Создать школу</button></form><div class="stack">${state.store.schools.map((school)=>`<div class="list-item"><div><strong>${school.name}</strong><div class="muted">Учителей: ${state.store.teachers.filter((t)=>t.schoolId===school.id).length}</div></div><button class="danger" data-delete-school="${school.id}">Удалить</button></div>`).join('')}</div></div><div class="panel stack"><h3>Учителя</h3><form id="teacherForm" class="stack"><input name="name" placeholder="Имя учителя" required /><input name="email" type="email" placeholder="Email" required /><select name="schoolId">${state.store.schools.map((school)=>`<option value="${school.id}">${school.name}</option>`).join('')}</select><button>Добавить учителя</button></form><div class="stack">${state.store.teachers.map((teacher)=>`<div class="list-item"><div><strong>${teacher.name}</strong><div class="muted">${teacher.email} · ${state.store.schools.find((s)=>s.id===teacher.schoolId)?.name || 'Без школы'}</div></div><button class="danger" data-delete-teacher="${teacher.id}">Удалить</button></div>`).join('')}</div></div></div></section>`
}

function classesPage() {
  const teacher = state.currentUser
  const classes = state.store.classes.filter((c) => teacher.classIds.includes(c.id))
  return `<section class="page"><div class="header"><div><h2>Мои классы</h2><p class="muted">Без экспорта. Для нового класса не требуется вводить количество учеников — оно считается автоматически.</p></div></div><div class="grid two"><div class="panel stack"><h3>Добавить класс</h3><form id="classForm" class="stack"><input name="name" placeholder="Например, 9В" required /><input name="year" type="number" value="2026" required /><button>Создать класс</button></form></div><div class="panel stack"><h3>Добавить ученика</h3><form id="studentForm" class="stack"><input name="name" placeholder="ФИО ученика" required /><input name="email" type="email" placeholder="Email ученика" required /><select name="classId">${classes.map((cls)=>`<option value="${cls.id}">${cls.name}</option>`).join('')}</select><button>Добавить ученика</button></form></div></div><div class="grid cards">${classes.map((cls)=>{ const students=state.store.students.filter((s)=>s.classId===cls.id); return `<div class="panel stack"><div><h3>${cls.name}</h3><div class="muted">Учебный год: ${cls.year} · Учеников: ${students.length}</div></div>${students.map((s)=>`<div class="list-item"><span>${s.name}</span><span class="muted">${s.email}</span></div>`).join('') || '<div class="empty">Пока нет учеников.</div>'}</div>`}).join('')}</div></section>`
}

function schedulePage() {
  const user = state.currentUser
  const range = weekRange(state.weekShift)
  const allowed = weeklyLessons().filter((lesson) => user.role === 'teacher' ? lesson.teacherId === user.id : lesson.classId === user.classId).sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start))
  return `<section class="page"><div class="header"><div><h2>Расписание</h2><p class="muted">${user.role === 'teacher' ? 'Урок открывается по карточке, а внутри можно сразу выставлять оценки и посещаемость.' : 'Показывается только одна выбранная неделя. Доступно переключение на предыдущую и следующую недели.'}</p></div><div class="row" style="flex:0 0 auto"><button class="secondary" data-week="prev">← Предыдущая</button><span class="week-pill">${formatDate(iso(range.start))} — ${formatDate(iso(range.end))}</span><button class="secondary" data-week="next">Следующая →</button></div></div>${user.role === 'teacher' ? teacherScheduleForms(allowed) : ''}<div class="grid cards">${allowed.map((lesson)=>lessonCard(lesson)).join('') || '<div class="empty">На этой неделе уроков нет.</div>'}</div>${user.role === 'teacher' && state.selectedLessonId ? lessonDetail(state.store.lessons.find((l)=>l.id===state.selectedLessonId)) : ''}</section>`
}

function teacherScheduleForms(allowed) {
  const teacher = state.currentUser
  const teacherSubjects = state.store.subjects.filter((s) => s.teacherId === teacher.id)
  const teacherClasses = state.store.classes.filter((c) => teacher.classIds.includes(c.id))
  return `<div class="grid two"><div class="panel stack"><h3>Новый предмет</h3><form id="subjectForm" class="stack"><input name="name" placeholder="Название предмета" required /><button>Создать предмет</button></form><div class="muted">Предметы при добавлении урока выбираются из списка доступных.</div></div><div class="panel stack"><h3>Добавить урок</h3><form id="lessonForm" class="stack"><select name="subjectId" required><option value="">Выберите предмет</option>${teacherSubjects.map((s)=>`<option value="${s.id}">${s.name}</option>`).join('')}</select><select name="classId">${teacherClasses.map((c)=>`<option value="${c.id}">${c.name}</option>`).join('')}</select><div class="row"><input name="date" type="date" value="${iso(TODAY)}" required /><input name="start" type="time" value="08:30" required /><input name="end" type="time" value="09:15" required /></div><input name="topic" placeholder="Тема урока" required /><input name="room" placeholder="Кабинет" value="101" required /><button>Добавить урок</button></form></div></div>`
}

function lessonCard(lesson) {
  const subject = findSubject(lesson.subjectId)
  const cls = findClass(lesson.classId)
  const teacher = findTeacher(lesson.teacherId)
  return `<button class="lesson-card ${state.selectedLessonId === lesson.id ? 'active' : ''}" data-open-lesson="${lesson.id}"><div class="row"><strong>${subject?.name || 'Предмет'}</strong><span>${lesson.start}–${lesson.end}</span></div><div>${formatDate(lesson.date)} · ${cls?.name || ''} · Каб. ${lesson.room}</div><div class="muted">${lesson.topic}</div><div class="muted">Учитель: ${teacher?.name || '—'}</div></button>`
}

function lessonDetail(lesson) {
  if (!lesson) return ''
  const students = state.store.students.filter((s) => s.classId === lesson.classId)
  const subject = findSubject(lesson.subjectId)
  return `<div class="panel"><div class="header"><div><h3>Урок: ${subject?.name || ''}</h3><p class="muted">Детальный экран открывается только из расписания или списка уроков. Здесь же доступны оценка и посещаемость.</p></div></div><div class="table"><div class="th">Ученик</div><div class="th">Дата</div><div class="th">Посещаемость</div><div class="th">Оценка</div>${students.map((student)=>{ const att = state.store.attendance.find((a)=>a.lessonId===lesson.id&&a.studentId===student.id); const gr = state.store.grades.find((g)=>g.lessonId===lesson.id&&g.studentId===student.id); return `<div class="td"><strong>${student.name}</strong></div><div class="td">${formatDate(lesson.date)}</div><div class="td"><select data-attendance="${student.id}|${lesson.id}|${lesson.subjectId}|${lesson.date}"><option value="p" ${att?.status==='p'?'selected':''}>p — был</option><option value="l" ${att?.status==='l'?'selected':''}>l — опоздал</option><option value="a" ${att?.status==='a'?'selected':''}>a — отсутствовал</option></select></div><div class="td"><select data-grade="${student.id}|${lesson.id}|${lesson.subjectId}|${lesson.date}"><option value="" ${!gr?'selected':''}>—</option><option value="2" ${gr?.value==='2'?'selected':''}>2</option><option value="3" ${gr?.value==='3'?'selected':''}>3</option><option value="4" ${gr?.value==='4'?'selected':''}>4</option><option value="5" ${gr?.value==='5'?'selected':''}>5</option></select></div>` }).join('')}</div></div>`
}

function gradesPage() {
  const user = state.currentUser
  if (user.role === 'teacher') {
    const lessons = state.store.lessons.filter((l) => l.teacherId === user.id).sort((a,b)=>a.date.localeCompare(b.date)||a.start.localeCompare(b.start))
    return `<section class="page"><div class="header"><div><h2>Оценки</h2><p class="muted">Выберите любой урок из разных классов, чтобы открыть журнал и заполнить оценки для существующих учеников.</p></div></div><div class="grid cards">${lessons.map((lesson)=>lessonCard(lesson)).join('')}</div>${state.selectedLessonId ? lessonDetail(state.store.lessons.find((l)=>l.id===state.selectedLessonId)) : '<div class="empty">Выберите урок, чтобы открыть журнал.</div>'}</section>`
  }
  const grades = state.store.grades.filter((g) => g.studentId === user.id)
  const attendance = state.store.attendance.filter((a) => a.studentId === user.id)
  const subjectIds = [...new Set([...grades.map((g)=>g.subjectId), ...attendance.map((a)=>a.subjectId)])]
  return `<section class="page"><div class="header"><div><h2>Оценки</h2><p class="muted">Только мои оценки и моя посещаемость. Средний балл считается отдельно по каждому предмету, а даты видны при наведении.</p></div></div><div class="stack">${subjectIds.map((subjectId)=>{ const subject = findSubject(subjectId); const g = grades.filter((item)=>item.subjectId===subjectId); const a = attendance.filter((item)=>item.subjectId===subjectId); const row = [...g.map((item)=>({label:item.value,title:`Оценка · ${formatDate(item.date)}${item.comment?` · ${item.comment}`:''}`,cls:`g${item.value}`})), ...a.map((item)=>({label:item.status,title:`Посещаемость · ${formatDate(item.date)}${item.comment?` · ${item.comment}`:''}`,cls:`a${item.status}`}))].sort((x,y)=>x.title.localeCompare(y.title)); return `<div class="panel"><div class="header"><div><h3>${subject?.name || ''}</h3><div class="muted">Средний балл: ${average(g)}</div></div></div><div class="chips">${row.map((item)=>`<span class="chip ${item.cls}" title="${item.title}">${item.label}</span>`).join('')}</div></div>`}).join('')}</div></section>`
}

function homeworkPage() {
  const user = state.currentUser
  const items = state.store.homework.filter((item) => {
    const lesson = state.store.lessons.find((l) => l.id === item.lessonId)
    return user.role === 'teacher' ? lesson?.teacherId === user.id : lesson?.classId === user.classId
  })
  return `<section class="page"><div class="header"><div><h2>Домашние задания</h2><p class="muted">${user.role === 'teacher' ? 'Создание ДЗ доступно учителю и работает из формы ниже.' : 'Ученик видит только задания своего класса без кнопки создания.'}</p></div></div>${user.role === 'teacher' ? `<div class="panel stack"><h3>Создать ДЗ</h3><form id="homeworkForm" class="stack"><select name="lessonId">${state.store.lessons.filter((l)=>l.teacherId===user.id).map((lesson)=>`<option value="${lesson.id}">${findSubject(lesson.subjectId)?.name || ''} · ${findClass(lesson.classId)?.name || ''} · ${formatDate(lesson.date)}</option>`).join('')}</select><input name="title" placeholder="Краткое название" required /><textarea name="description" rows="4" placeholder="Описание"></textarea><input name="dueDate" type="date" value="${iso(TODAY)}" required /><button>Создать ДЗ</button></form></div>` : ''}<div class="grid cards">${items.map((item)=>`<div class="panel"><h3>${item.title}</h3><div class="muted">${findSubject(item.subjectId)?.name || ''} · до ${formatDate(item.dueDate)}</div><p>${item.description}</p></div>`).join('') || '<div class="empty">Нет домашних заданий.</div>'}</div></section>`
}

function stat(title, value, subtitle) { return `<div class="card-stat"><span class="muted">${title}</span><strong>${value}</strong><small>${subtitle}</small></div>` }

function bindEvents() {
  document.querySelector('[data-action="login"]')?.addEventListener('click', () => {
    const email = document.getElementById('loginSelect').value
    state.currentUser = allUsers().find((user) => user.email === email)
    state.activeNav = state.currentUser.role === 'admin' ? 'admin' : 'dashboard'
    state.selectedLessonId = null
    state.weekShift = 0
    render()
  })
  document.querySelector('[data-action="logout"]')?.addEventListener('click', () => { state.currentUser = null; render() })
  document.querySelectorAll('[data-nav]').forEach((el) => el.addEventListener('click', () => { state.activeNav = el.dataset.nav; state.selectedLessonId = null; render() }))
  document.querySelectorAll('[data-week]').forEach((el) => el.addEventListener('click', () => { state.weekShift += el.dataset.week === 'next' ? 1 : -1; render() }))
  document.querySelectorAll('[data-open-lesson]').forEach((el) => el.addEventListener('click', () => { state.selectedLessonId = el.dataset.openLesson; render() }))
  document.getElementById('schoolForm')?.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); state.store.schools.push({ id: uid('school'), name: fd.get('name').toString() }); save(); render() })
  document.querySelectorAll('[data-delete-school]').forEach((el) => el.addEventListener('click', () => { const schoolId = el.dataset.deleteSchool; state.store.schools = state.store.schools.filter((s)=>s.id!==schoolId); state.store.teachers = state.store.teachers.filter((t)=>t.schoolId!==schoolId); state.store.classes = state.store.classes.filter((c)=>c.schoolId!==schoolId); state.store.students = state.store.students.filter((s)=>s.schoolId!==schoolId); save(); render() }))
  document.getElementById('teacherForm')?.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); state.store.teachers.push({ id: uid('teacher'), role: 'teacher', name: fd.get('name').toString(), email: fd.get('email').toString(), schoolId: fd.get('schoolId').toString(), classIds: [] }); save(); render() })
  document.querySelectorAll('[data-delete-teacher]').forEach((el) => el.addEventListener('click', () => { const teacherId = el.dataset.deleteTeacher; state.store.teachers = state.store.teachers.filter((t)=>t.id!==teacherId); state.store.subjects = state.store.subjects.filter((s)=>s.teacherId!==teacherId); save(); render() }))
  document.getElementById('classForm')?.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); const id = uid('class'); state.store.classes.push({ id, schoolId: state.currentUser.schoolId, name: fd.get('name').toString(), year: Number(fd.get('year')), curatorTeacherId: state.currentUser.id }); state.currentUser.classIds.push(id); const teacher = state.store.teachers.find((t)=>t.id===state.currentUser.id); teacher.classIds.push(id); save(); render() })
  document.getElementById('studentForm')?.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); const classId = fd.get('classId').toString(); const cls = findClass(classId); state.store.students.push({ id: uid('student'), role: 'student', name: fd.get('name').toString(), email: fd.get('email').toString(), schoolId: cls.schoolId, classId }); save(); render() })
  document.getElementById('subjectForm')?.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); state.store.subjects.push({ id: uid('subject'), name: fd.get('name').toString(), teacherId: state.currentUser.id }); save(); render() })
  document.getElementById('lessonForm')?.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); state.store.lessons.push({ id: uid('lesson'), subjectId: fd.get('subjectId').toString(), classId: fd.get('classId').toString(), teacherId: state.currentUser.id, date: fd.get('date').toString(), start: fd.get('start').toString(), end: fd.get('end').toString(), topic: fd.get('topic').toString(), room: fd.get('room').toString() }); save(); render() })
  document.getElementById('homeworkForm')?.addEventListener('submit', (e) => { e.preventDefault(); const fd = new FormData(e.target); const lesson = state.store.lessons.find((l)=>l.id===fd.get('lessonId').toString()); state.store.homework.push({ id: uid('hw'), lessonId: lesson.id, subjectId: lesson.subjectId, title: fd.get('title').toString(), description: fd.get('description').toString(), dueDate: fd.get('dueDate').toString() }); save(); render() })
  document.querySelectorAll('[data-attendance]').forEach((el) => el.addEventListener('change', () => { const [studentId, lessonId, subjectId, date] = el.dataset.attendance.split('|'); state.store.attendance = state.store.attendance.filter((a)=>!(a.studentId===studentId&&a.lessonId===lessonId)); state.store.attendance.push({ id: uid('attendance'), studentId, lessonId, subjectId, status: el.value, date }); save(); }))
  document.querySelectorAll('[data-grade]').forEach((el) => el.addEventListener('change', () => { const [studentId, lessonId, subjectId, date] = el.dataset.grade.split('|'); state.store.grades = state.store.grades.filter((g)=>!(g.studentId===studentId&&g.lessonId===lessonId)); if (el.value) state.store.grades.push({ id: uid('grade'), studentId, lessonId, subjectId, value: el.value, date }); save(); }))
}

render()
