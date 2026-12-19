# founder-consumer — панель покупателей

## Зачем

Симуляция множества покупателей (по умолчанию **100** суб-агентов, `--quick` → 20): один питч → кто покупает, кто нет, почему; сегменты, возражения, ответы по цене для **founder-pricing**.

## Когда подключать skill

- «Купят ли», «прогони панель», «симулируй клиентов», validate demand.
- После идеи и (желательно) конкурентов; до pricing/offer.

## Требования

- **Python 3.8+** для `panel.py` в папке skill.
- Артефакты: `founder/panel/`, `founder/pitch.md`, результаты в `founder/panel/results.md`.

## Канон

[`SKILL.md`](SKILL.md) · [`customer.example.json`](customer.example.json)

## Связанное

- [`founder-pricing`](../founder-pricing/README.md), [`founder-offer`](../founder-offer/README.md)
- Примеры: [`examples.md`](examples.md)
