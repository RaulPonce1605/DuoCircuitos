from pathlib import Path

import yaml

from app.content_import.validate import DEFAULT_SYLLABUS_DIR, validate_syllabus


def _copy(tmp_path: Path) -> Path:
    import shutil

    target = tmp_path / "contenido"
    shutil.copytree(DEFAULT_SYLLABUS_DIR, target)
    return target


def test_every_unit_has_at_least_two_walkthroughs() -> None:
    report = validate_syllabus(DEFAULT_SYLLABUS_DIR)
    assert report.ok, report.errors
    # Todas las unidades del camino tienen al menos dos ejemplos resueltos.
    assert report.path is not None
    units = [
        unit.id
        for stage in report.path.stages
        for section in stage.sections
        for unit in section.units
    ]
    assert sorted(report.walkthroughs) == sorted(units)
    assert all(len(data.walkthroughs) >= 2 for data in report.walkthroughs.values())


def test_highlight_must_exist_in_the_current_drawing(tmp_path: Path) -> None:
    root = _copy(tmp_path)
    path = root / "recorridos" / "u01-ley-de-ohm.yaml"
    data = yaml.safe_load(path.read_text(encoding="utf-8"))
    data["recorridos"][0]["pasos"][0]["resaltar"] = ["zz"]
    path.write_text(yaml.safe_dump(data, allow_unicode=True), encoding="utf-8")

    report = validate_syllabus(root)
    assert any("'zz' no está en el dibujo" in error for error in report.errors)


def test_file_name_must_match_an_existing_unit(tmp_path: Path) -> None:
    root = _copy(tmp_path)
    source = root / "recorridos" / "u01-ley-de-ohm.yaml"
    (root / "recorridos" / "u99-nada.yaml").write_text(
        source.read_text(encoding="utf-8").replace("unidad: u01-ley-de-ohm", "unidad: u99-nada"),
        encoding="utf-8",
    )
    source.unlink()

    report = validate_syllabus(root)
    assert any("la unidad no existe en camino.yaml" in error for error in report.errors)
