# Проверить: Hermes Agent, Shannon, OpenOutreach

**Статус:** open  
**Дата:** 2026-12-07  
**Автор:** команда / feedback  
**Область:** docs | агент | внешние сервисы

## Контекст

Список внешних продуктов для **ознакомительной проверки**: полезность для Sedona, sandbox-клиента, личного/командного workflow. **Не** внедрять без отдельного решения.

## Кратко (как запомнить)

**1️⃣ Hermes Agent (Nous Research)**  
Личный ИИ-агент, который работает на **вашем железе**. Пример: живёт на **Jetson Orin Nano** и отвечает в **Telegram**. С **локальной** моделью документы и финансы не уходят на чужие API нейросетей (если не подключать облачный провайдер).

**2️⃣ Shannon (Keygraph)**  
ИИ-**пентестер** (не путать с B2B-сервисом meetshannon.ai): у [KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) на GitHub **50k+ звёзд**. Читает код сайта/приложения, **сам пробует атаковать** running app и в отчёт пишет только то, что **доказал эксплойтом** («no exploit, no report»). Имеет смысл прогнать проект, собранный в Claude Code / Cursor. ⚠️ Запускать **только на своих** сайтах и стендах, с письменным разрешением — агент реально бьёт по приложению.

**3️⃣ OpenOutreach**  
Достаточно описать **продукт** и **целевую аудиторию** — дальше система сама ищет потенциальных клиентов, пишет **личное** письмо и отправляет. Если почты нет — сценарий с **LinkedIn** (уточнить в репо/docs при проверке: в публичном FAQ часть флоу завязана на licensed data + свой mailbox).

---

## Что проверить (технически)

### 1. Hermes Agent (Nous Research)

|            |                                                                                                                                                                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Суть**   | OSS (MIT) автономный агент: CLI/TUI, Telegram/Discord/Slack/…, память, skills ([agentskills.io](https://agentskills.io)), cron, субагенты, песочницы (local/Docker/SSH/Modal и др.).                                                                  |
| **Ссылки** | [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com/) · [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent)                                                                                                   |
| **Ревью**  | Jetson/edge: хватит ли RAM/CPU под выбранную local-модель; пересечение с Cursor + `.cursor/skills` (дубли vs идеи). **Security:** local backend = широкий shell/fs — Docker/VPS, не YOLO, SECURITY.md. Нужен ли второй «always-on» агент рядом с IDE. |

### 2. Shannon (Keygraph — AI pentester)

|            |                                                                                                                                                                                                                                                                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Суть**   | Автономный пентест web + API: анализ **исходников** + live exploitation; отчёты PDF/Markdown/SARIF. AGPL-3.0.                                                                                                                                                                                                              |
| **Ссылки** | [github.com/KeygraphHQ/shannon](https://github.com/KeygraphHQ/shannon) · [keygraph.io](https://keygraph.io/) · старт: `npx @keygraph/shannon@latest`                                                                                                                                                                       |
| **Ревью**  | Прогон **staging** этого Nuxt-клиента (не prod без RoE). Интеграция в CI (GitHub Action) vs разовый локальный scan. Куда уходит контекст кода (BYOK-провайдер). Полезно после больших AI-генераций (Claude Code/Cursor). **Не** путать с [meetshannon.ai](https://www.meetshannon.ai/) (appointment setting) — другое имя. |

### 3. OpenOutreach

|            |                                                                                                                                                                                                                                                                             |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Суть**   | Self-hosted OSS: описание ICP → discovery (лицензированный B2B-провайдер, напр. BetterContact) → LLM **вердикт + причина** → resolve email → письмо из **своего** ящика (OpenOutSend). Без скрапинга соцсетей в заявленной модели.                                          |
| **Ссылки** | [openoutreach.app](https://openoutreach.app/) · [eracle/OpenOutreach](https://github.com/eracle/openoutreach)                                                                                                                                                               |
| **Ревью**  | `uv tool install openoutreach`, ключи LLM и платные credits на email; промпты vs наши `secrets-safety` / `public-api-errors`. LinkedIn-ветку из «человеческого» описания сверить с актуальным README. Reply rate не обещают — ок для эксперимента, не для обещаний бизнесу. |

## Вопрос / что обсудить

- Use case: **edge-бот** (Hermes), **security gate** перед релизом (Shannon), **outbound** (OpenOutreach) — три разные оси.
- Shannon: периодичность (каждый PR vs раз в спринт), артефакты в `docs/` или `.github/`.
- Hermes на Jetson: документировать setup в feedback после успешного пилота?
- Критерий закрытия: таблица `adopt` / `watch` / `skip` по каждому сервису.

## Предложение (опционально)

После ревью — один `resolved` с итогом; **не** коммитить ключи; Shannon **не** на production без explicit authorization.

## Ссылки (внутри репо)

- Skills/агент: `.cursor/skills/`, [canon-rules.md](../../repo/canon-rules.md)
- [2026-12-07-lazy-import-and-lazy-components.md](./2026-12-07-lazy-import-and-lazy-components.md)

---

## Решение (заполнить при закрытии)

**Статус:**  
**Итог:** …
