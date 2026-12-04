# PR Policy — pull request по запросу

## Зачем

Когда пользователь просит PR — подготовить ветку, прогнать checks, self-review diff и создать PR через `gh pr create` со структурированным телом.

## Когда агент опирается на модуль

- «Открой PR», «создай pull request», push **для review**.
- **Не** применять, если нужен только локальный commit или нет `gh`/remote.

Push и история — тот же барьер, что в [`git-policy`](../git-policy/SKILL.md).

## Канон

[SKILL.md](./SKILL.md)

## Связанные модули

- [`git-policy`](../git-policy/SKILL.md) — commit/push только по запросу.
- [`lint-policy`](../lint-policy/SKILL.md) и [`test-policy`](../test-policy/SKILL.md) — до PR.
- [`secrets-safety`](../secrets-safety/SKILL.md) — diff без секретов.

## Справочник

Примеры: [examples.md](./examples.md)
