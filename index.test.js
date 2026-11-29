/**
 * @jest-environment jsdom
 */
import { jest, describe, beforeEach, test, expect } from "@jest/globals";
import { Firefly, initFireflyEngine, initBookControls } from "./index.js";

test("initBookControls opens and closes book state and ARIA attributes", () => {
    jest.useFakeTimers();

    document.body.innerHTML = `
      <div id="book"></div>
      <button id="toggle-book-btn" aria-expanded="false" aria-label="Open book">
        <span id="toggle-btn-label">Open</span>
      </button>
    `;

    const bookEl = document.getElementById("book");
    const toggleBtn = document.getElementById("toggle-book-btn");
    const toggleBtnLabel = document.getElementById("toggle-btn-label");
    const onOpen = jest.fn();
    const onClose = jest.fn();

    const controls = initBookControls({
      bookEl,
      toggleBtn,
      toggleBtnLabel,
      onOpen,
      onClose,
    });

    controls.openBook();
    expect(controls.getIsOpen()).toBe(true);
    expect(bookEl.classList.contains("is-open")).toBe(true);
    expect(toggleBtnLabel.textContent).toBe("Close");
    expect(toggleBtn.getAttribute("aria-expanded")).toBe("true");
    expect(onOpen).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(1850);

    controls.closeBook();
    expect(controls.getIsOpen()).toBe(false);
    expect(bookEl.classList.contains("is-closing")).toBe(true);
    expect(toggleBtnLabel.textContent).toBe("Open");
    expect(toggleBtn.getAttribute("aria-expanded")).toBe("false");
    expect(onClose).toHaveBeenCalledTimes(1);

    jest.useRealTimers();
  });
