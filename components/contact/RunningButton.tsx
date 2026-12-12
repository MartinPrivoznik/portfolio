"use client";

import { Button, Spinner, cn } from "@heroui/react";
import { useState } from "react";
import type { AnyObjectSchema } from "yup";
import type { ContactFormType } from "@/types";

type RunningButtonProps = {
  loading: boolean;
  validationSchema: AnyObjectSchema;
  formData: ContactFormType;
  text: string;
};

/** Submit button that jumps away from the cursor while the form is invalid. */
export const RunningButton = ({
  loading,
  validationSchema,
  formData,
  text,
}: RunningButtonProps) => {
  const [ranLeft, setRanLeft] = useState(false);
  const [lastFormData, setLastFormData] = useState(formData);

  // Come back whenever the form changes (state adjusted during render, no effect needed).
  if (formData !== lastFormData) {
    setLastFormData(formData);
    setRanLeft(false);
  }

  const handleMouseEnter = () => {
    try {
      validationSchema.validateSync(formData);
    } catch {
      setRanLeft(!ranLeft);
    }
  };

  return (
    <Button
      type="submit"
      className={cn("font-semibold !transition-all", ranLeft && "md:mr-[50%]")}
      color="primary"
      variant="shadow"
      radius="full"
      isDisabled={loading}
      onMouseEnter={handleMouseEnter}
    >
      {text}
      {loading && <Spinner color="default" size="sm" />}
    </Button>
  );
};
