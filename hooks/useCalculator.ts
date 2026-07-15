import { useState, useCallback } from "react";
import type { CalculatorAnswers, ContactInfo } from "@/lib/calculatorLogic";

const INITIAL_ANSWERS: CalculatorAnswers = {
  roofShape: null,
  area: null,
  slope: null,
  floors: null,
  priority: null,
  profile: null,
  longevity: null,
  maintenance: null,
  ecoFriendly: null,
};

const INITIAL_CONTACT: ContactInfo = {
  phone: "",
  email: "",
  postalCode: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  consent: false,
};

export function useCalculator() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<CalculatorAnswers>({ ...INITIAL_ANSWERS });
  const [contact, setContact] = useState<ContactInfo>({ ...INITIAL_CONTACT });
  const [submitted, setSubmitted] = useState(false);

  const open = useCallback(() => {
    setIsOpen(true);
    setStep(0);
    document.body.style.overflow = "hidden";
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
    if (submitted) {
      setTimeout(() => {
        setStep(0);
        setAnswers({ ...INITIAL_ANSWERS });
        setContact({ ...INITIAL_CONTACT });
        setSubmitted(false);
      }, 300);
    }
  }, [submitted]);

  const next = useCallback(() => {
    setStep((s) => Math.min(s + 1, 13));
  }, []);

  const prev = useCallback(() => {
    setStep((s) => Math.max(s - 1, 0));
  }, []);

  const goTo = useCallback((s: number) => setStep(s), []);

  const setAnswer = useCallback(<K extends keyof CalculatorAnswers>(key: K, value: CalculatorAnswers[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
  }, []);

  const setContactField = useCallback(<K extends keyof ContactInfo>(key: K, value: ContactInfo[K]) => {
    setContact((c) => ({ ...c, [key]: value }));
  }, []);

  const submit = useCallback(() => {
    setSubmitted(true);
    next();
  }, [next]);

  const wizardProgress = answers.profile
    ? 9
    : answers.priority
      ? 8
      : answers.floors
        ? 7
        : answers.slope
          ? 6
          : answers.area
            ? 5
            : answers.roofShape
              ? 4
              : 3;

  return {
    isOpen,
    step,
    answers,
    contact,
    submitted,
    open,
    close,
    next,
    prev,
    goTo,
    setAnswer,
    setContactField,
    submit,
    wizardProgress,
  };
}
