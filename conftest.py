"""Gives this app's backend tests the platform's fixtures (`client`, `db_setup`, `core_is_up`...).

They come from the submodule's own `conftest.py`, so both repos test against the
same app: the platform's composer with every installed component, which here
includes Space.
"""

from __future__ import annotations

from importlib.util import module_from_spec, spec_from_file_location
from pathlib import Path

import pytest

PLATFORM_CONFTEST = Path(__file__).parent / "sentinel" / "conftest.py"


def pytest_configure(config: pytest.Config) -> None:
    """Load the platform's conftest as a plugin, so its fixtures apply to every test here.

    By file, not `import conftest`: that name is already this file's.

    Raises:
        pytest.UsageError: the submodule has not been fetched.
    """
    spec = spec_from_file_location("platform_conftest", PLATFORM_CONFTEST)
    if not PLATFORM_CONFTEST.is_file() or spec is None or spec.loader is None:
        raise pytest.UsageError("sentinel/ is empty: run `git submodule update --init`")
    platform_conftest = module_from_spec(spec)
    spec.loader.exec_module(platform_conftest)
    config.pluginmanager.register(platform_conftest, "platform_conftest")
