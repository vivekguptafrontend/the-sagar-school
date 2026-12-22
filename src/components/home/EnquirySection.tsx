"use client";

import { useState, type FormEvent } from "react";
import styles from "../../styles/EnquirySection.module.css";
import { appConst } from "@/constants/appConst";
import ClassDropdown from "./ClassDropdown";

export default function EnquirySection() {
  const [submitStatus, setSubmitStatus] =
    useState<"idle" | "sending" | "success" | "error">("idle");

  const handleEnquiry = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus("sending");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error(appConst.enquiry.requestFailed);

      form.reset();
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
    }
  };

  return (
    <section className={styles.enquiry} id="enquire">
      <div className={styles.enquiryIntro}>
        <span className={styles.sectionKicker}>{appConst.enquiry.kicker}</span>
        <h2>{appConst.enquiry.titleFirstLine}<br />{appConst.enquiry.titleSecondLine}</h2>
        <p>{appConst.enquiry.description}</p>
        <div className={styles.contactDetails}>
          <a href={appConst.enquiry.phoneHref}>{appConst.enquiry.phone}</a>
          <a href={appConst.enquiry.emailHref}>{appConst.enquiry.email}</a>
        </div>
      </div>

      <form className={styles.enquiryForm} onSubmit={handleEnquiry}>
        <label>
          {appConst.enquiry.parentName}
          <input name="parentName" type="text" required />
        </label>
        <label>
          {appConst.enquiry.phoneLabel}
          <input name="phone" type="tel" required />
        </label>
        <div className={styles.enquiryField}>
          {appConst.enquiry.classLabel}
          <ClassDropdown
            name="className"
            options={appConst.enquiry.classes}
            label={appConst.enquiry.classLabel}
            defaultValue={appConst.enquiry.classes[0]}
          />
        </div>
        <button
          className={styles.enquirySubmitButton}
          type="submit"
          disabled={submitStatus === "sending"}
        >
          {submitStatus === "sending" ? appConst.enquiry.submitSending : appConst.enquiry.submitIdle} <span aria-hidden="true">→</span>
        </button>
        {submitStatus === "success" && (
          <p className={styles.formMessage} role="status">
            {appConst.enquiry.success}
          </p>
        )}
        {submitStatus === "error" && (
          <p className={styles.formMessageError} role="alert">
            {appConst.enquiry.error}
          </p>
        )}
      </form>
    </section>
  );
}
