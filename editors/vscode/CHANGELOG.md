# Changelog

## Unreleased

## 0.3.1 - 2026-12-09

### Fixed

- An edit made just as the diagram view loaded the file again, after code,
  diagrams or test results changed, could be undone and then saved without
  it. The view now keeps the edit; reverting still discards it.

## 0.3.0 - 2026-12-09

### Changed

- Updated dependencies, among them DOMPurify 3.5.1. Nothing else changed;
  the version follows the gems'.

## 0.2.0 - 2026-10-23

### Changed

- The coverage panel also lists Minitest tests, from `test/…_test.rb`, and
  says "No spec or test found" when a file has neither.

## 0.1.1 - 2026-10-23

### Changed

- Leave out excalidraw.com's Firebase settings, for collaboration and
  sharing the extension does not offer, which Open VSX refused as an API
  key.

## 0.1.0 - 2026-10-23

The first release.

### Added

- Gutter markers on the lines a diagram links to, showing the test results
  behind each link, with a hover that explains them.
- Flip Between Code and Diagram (`⌥⌘U` / `Ctrl+Alt+U`), which offers to create
  an empty diagram for a file that has none.
- A status bar item that summarizes the diagram's links, or says why the file
  could not be inspected.
- A drawing editor for `.excalidraw` and `.excalidraw.md` files, built on
  Excalidraw, that outlines linked shapes by test status and opens the code
  behind a clicked link. Flipping from code opens it.
- Saving, reverting and backups of unsaved drawings, through `omoteura save`,
  which keeps an Obsidian note intact and refuses to overwrite a change made
  elsewhere.
- Omoteura: Draft Diagram, which drafts the open file's diagram or adds
  what it lacks, with the `omoteura.draftFormat` setting.
- Omoteura: Link Shape to Code, which links the selected shape to a place
  picked from the attached code.
- The Omoteura Coverage panel, listing which declarations and public methods
  of the open file its specs cover.
- A one-time notice with the fix when omoteura cannot run: Ruby too old (as
  when VS Code finds the system Ruby), omoteura missing from the Gemfile, gems
  not installed, no Gemfile, or a program not on PATH.
