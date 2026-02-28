import styles from "./ContactForm.module.css";
import { useEffect, useState } from "react";

import { privacyPolicies } from "../../../content/PrivacyPolicies";

import Button from "../../Button/Button";

export default function ContactForm() {
  const [modalOpen, setModalOpen] = useState(false);
  const [checked, setChecked] = useState(false);

  const handleModalOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setModalOpen(true);
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  const handleCheckBox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(e.target.checked);
  };

  const handleSubmit = () => {
    console.log("se envio el formulario");
  };

  useEffect(() => {
    if (!modalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  return (
    <>
      <section className={styles.section} id="contact">
        <div className={styles.inner}>
          <div className={styles.formContainer}>
            <h3 className={styles.title}>CONTACTANOS</h3>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.inputBox}>
                <label htmlFor="name">Nombre</label>
                <input type="text" name="name" id="name" required />
              </div>
              <div className={styles.inputBox}>
                <label htmlFor="last_name">Apellido</label>
                <input type="text" name="last_name" id="last_name" required />
              </div>
              <div className={styles.inputBox}>
                <label htmlFor="company">Empresa</label>
                <input type="text" name="comany" id="company" required />
              </div>
              <div className={styles.inputBox}>
                <label htmlFor="email">Email Corporativo</label>
                <input type="email" name="email" id="email" required />
              </div>
              <div className={styles.inputBox}>
                <label htmlFor="phone">Teléfono</label>
                <input type="tel" name="phone" id="phone" required />
              </div>

              <div className={styles.inputBox}>
                <label htmlFor="interest">Interés</label>
                <select name="interest" id="interest" required>
                  <option value="interest0" disabled selected></option>
                  <option value="interest1">Interes 1</option>
                  <option value="interest2">Interes 2</option>
                  <option value="interest3">Interes 3</option>
                  <option value="interest4">Interes 4</option>
                  <option value="interest5">Interes 5</option>
                </select>
              </div>

              <div className={`${styles.inputBox} ${styles.fullWidth}`}>
                <label htmlFor="message">Mensaje</label>
                <textarea name="message" id="message" required />
              </div>
            </form>
            <div className={styles.buttonContainer}>
              <div className={styles.privacy}>
                <input
                  type="checkbox"
                  name="privacy_policy"
                  id="privacy_policy"
                  required
                  onChange={handleCheckBox}
                />
                <span>Acepto las</span>{" "}
                <button
                  type="button"
                  onClick={handleModalOpen}
                  className={styles.policyLink}
                >
                  Políticas de privacidad
                </button>
              </div>

              <Button
                onClick={handleSubmit}
                variant="secondary"
                className={`${styles.sendButton} ${!checked ? styles.disabled : ""}`}
              >
                Enviar
              </Button>
            </div>
          </div>
        </div>
      </section>

      {modalOpen && (
        <div className={styles.modalBackdrop} onClick={handleModalClose}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <h2 className={styles.modalTitle}>{privacyPolicies.title}</h2>
            <div className={styles.policiesContent}>
              <p>{privacyPolicies.content}</p>
            </div>
            <div className={styles.modalActions}>
              <button
                type="button"
                className={styles.backButton}
                onClick={handleModalClose}
              >
                Atras
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
