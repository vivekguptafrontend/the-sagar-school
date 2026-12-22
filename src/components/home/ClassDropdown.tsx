"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "../../styles/ClassDropdown.module.css";

type ClassDropdownProps = {
  name: string;
  options: readonly string[];
  label: string;
  defaultValue: string;
};

export default function ClassDropdown({
  name,
  options,
  label,
  defaultValue,
}: ClassDropdownProps) {
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [selectedValue, setSelectedValue] = useState(defaultValue);
  const [activeIndex, setActiveIndex] = useState(
    Math.max(0, options.indexOf(defaultValue)),
  );
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsidePointer = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsidePointer);
    return () => document.removeEventListener("pointerdown", handleOutsidePointer);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) optionRefs.current[activeIndex]?.focus();
  }, [activeIndex, isOpen]);

  const openAt = (index: number) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const chooseOption = (index: number) => {
    setSelectedValue(options[index]);
    setActiveIndex(index);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      openAt(Math.max(0, options.indexOf(selectedValue)));
    }

    if (event.key === "Home") {
      event.preventDefault();
      openAt(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      openAt(options.length - 1);
    }
  };

  const handleOptionKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "Tab") {
      setIsOpen(false);
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex = (index + direction + options.length) % options.length;
      setActiveIndex(nextIndex);
    }

    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      chooseOption(index);
    }

    if (event.key === "Escape") {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div className={styles.customDropdown} ref={wrapperRef}>
      <input type="hidden" name={name} value={selectedValue} />
      <button
        ref={triggerRef}
        type="button"
        className={styles.customDropdownTrigger}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
          } else {
            openAt(Math.max(0, options.indexOf(selectedValue)));
          }
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        <span>{selectedValue}</span>
        <span className={styles.dropdownChevron} aria-hidden="true" />
      </button>
      {isOpen && (
        <div
          className={styles.customDropdownMenu}
          id={`${id}-listbox`}
          role="listbox"
          aria-label={label}
        >
          {options.map((option, index) => (
            <button
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              className={`${styles.customDropdownOption} ${
                index === activeIndex ? styles.activeDropdownOption : ""
              }`}
              tabIndex={index === activeIndex ? 0 : -1}
              type="button"
              role="option"
              aria-selected={option === selectedValue}
              key={option}
              onFocus={() => setActiveIndex(index)}
              onClick={() => chooseOption(index)}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
