"""Space's lifecycle, from the platform's test_modules_lifecycle.py before the sections got repos of their own."""

from typing import Any

from sentinel_space import module as space


def recorder(calls: list[str], name: str) -> Any:
    async def record_async(*args: Any, **kwargs: Any) -> None:
        calls.append(name)

    return record_async


class TestSpaceModule:
    async def test_prepare_creates_its_tables_then_backfills_the_radio_store(self, monkeypatch):
        # Core no longer creates Space's tables, so in-process Space must.
        calls: list[str] = []
        monkeypatch.setattr(space, "create_space_tables", recorder(calls, "tables"))
        monkeypatch.setattr(space, "backfill_satellite_radio_store", recorder(calls, "backfill"))

        await space.lifecycle.prepare()

        assert calls == ["tables", "backfill"]
