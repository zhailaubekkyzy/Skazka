/**
 * Сторож папки «Голос (сюда класть аудио)».
 * Раз в 5 минут смотрит, появился ли новый файл, и сообщает о нём в Make.
 * Сам файл никуда не отправляет: только номер темы, имя и ссылку.
 *
 * Настройка: вставить адрес из Make в HOOK, выбрать функцию «vklyuchit», нажать «Выполнить».
 */
const HOOK = 'СЮДА_АДРЕС_ИЗ_MAKE';
const FOLDER_ID = '1cgHdXnrwYljwHWv3jLE-J8xZDg7VZ4Xh';

/** Запустить один раз: включает проверку каждые 5 минут. */
function vklyuchit() {
  vyklyuchit();
  ScriptApp.newTrigger('proverit').timeBased().everyMinutes(5).create();
  proverit();
}

/** Остановить проверку. */
function vyklyuchit() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'proverit')
    .forEach(t => ScriptApp.deleteTrigger(t));
}

/** Одна проверка папки. Файл считается обработанным, только если Make ответил «принято». */
function proverit() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return; // прошлая проверка ещё идёт
  try {
    const seen = PropertiesService.getScriptProperties();
    const files = DriveApp.getFolderById(FOLDER_ID).getFiles();
    const errors = [];
    while (files.hasNext()) {
      const f = files.next();
      if (seen.getProperty(f.getId())) continue;
      const r = UrlFetchApp.fetch(HOOK, {
        method: 'post',
        contentType: 'application/json',
        payload: JSON.stringify({ number: nomer(f.getName()), fileName: f.getName(), fileUrl: f.getUrl() }),
        muteHttpExceptions: true,
      });
      if (r.getResponseCode() === 200) seen.setProperty(f.getId(), new Date().toISOString());
      else errors.push(f.getName() + ': Make ответил ' + r.getResponseCode());
    }
    // Ошибка → Google пришлёт письмо, а через 5 минут скрипт попробует ещё раз
    if (errors.length) throw new Error(errors.join('; '));
  } finally {
    lock.releaseLock();
  }
}

/** «10 садик.m4a» → «10», «№ 7.m4a» → «7». Номера в начале нет → «нет». */
function nomer(name) {
  const m = name.match(/^\s*(?:№|#)?\s*0*(\d{1,3})(?!\d)/);
  return m ? m[1] : 'нет';
}
