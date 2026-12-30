# Домашняя работа · Тамагочи
<img width="1321" height="817" alt="image" src="https://github.com/user-attachments/assets/a3c0c561-60c7-4066-8cbe-de68119afe76" />
# Мой питомец

Учебный проект на React и TypeScript. Можно кормить питомца, играть с ним,
укладывать его спать и вести журнал действий и заметок.

## Возможности

- Имя питомца и показатели: сытость, энергия, настроение
- Кнопки «Кормить», «Играть», «Спать»
- Добавление заметок с категорией и меткой «Важно»
- Редактирование текста заметки
- Фильтр журнала: «Все», «Только заметки», «Только важные»
- Удаление записей и начало новой игры

## Запуск

    npm install
    npm run dev

## Проверенные сценарии

1. Отправка пустой заметки: появляется ошибка, запись не добавляется, курсор в поле. <img width="1269" height="873" alt="image" src="https://github.com/user-attachments/assets/a5dc2309-ae51-422e-b6a1-efe1146711a0" />
2. Отправка одних пробелов: результат тот же. <img width="1327" height="880" alt="image" src="https://github.com/user-attachments/assets/867f9103-657d-403f-b105-a1939326d2d7" />
3. Успешная отправка: заметка появляется в журнале, поля очищаются. <img width="1400" height="876" alt="image" src="https://github.com/user-attachments/assets/6ffa0fb7-47fe-4f35-91fa-92fc0e6f9ba8" />
4. Заметка с галочкой получает метку «Важно». <img width="1242" height="834" alt="image" src="https://github.com/user-attachments/assets/08f43553-3574-41c7-9de9-b2c6f83aa201" />
5. Редактирование: новый текст сохраняется в той же записи.
<img width="1161" height="891" alt="image" src="https://github.com/user-attachments/assets/86055824-7f83-4887-9f85-305ebe5979b9" />
6. Сохранение пустого текста при редактировании: появляется ошибка, старый текст не меняется.
<img width="1228" height="900" alt="image" src="https://github.com/user-attachments/assets/5151e19f-1261-4d31-a307-72e489c5e996" />
7. Отмена редактирования: заметка остаётся прежней.
<img width="1228" height="888" alt="image" src="https://github.com/user-attachments/assets/8b82d44f-1961-4273-8c3e-8f713ac61944" />
8. Все три варианта фильтра показывают нужные записи.
<img width="1220" height="890" alt="image" src="https://github.com/user-attachments/assets/0a86e0b8-cb53-4c9c-ade3-9051876bf75d" />
9. Удаление убирает только выбранную запись.
<img width="1238" height="892" alt="image" src="https://github.com/user-attachments/assets/8107e149-01a5-4841-9ec2-0d6ec0a3f425" />
10. Кнопки действий меняют показатели, а заметки их не меняют.
<img width="1196" height="884" alt="image" src="https://github.com/user-attachments/assets/59af1435-3ce5-4e7a-9a6e-fd0784a6ce46" />
11. «Новая игра» сбрасывает показатели и журнал, имя сохраняется.
<img width="1167" height="899" alt="image" src="https://github.com/user-attachments/assets/7cf34796-e62a-4d0c-bf01-ed72305d54b6" />
- 




