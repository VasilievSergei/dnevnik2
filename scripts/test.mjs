import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const html = await readFile('public/index.html', 'utf8')
const js = await readFile('public/app.js', 'utf8')
assert.match(html, /id="app"/)
assert.match(js, /Админка/)
assert.match(js, /Создать школу/)
assert.match(js, /Мои классы/)
assert.match(js, /Оценки/)
assert.match(js, /Домашние задания/)
assert.match(js, /weekShift/)
assert.match(js, /selectedLessonId/)
console.log('All static assertions passed.')
