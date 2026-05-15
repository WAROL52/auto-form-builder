import type { Meta, StoryObj } from "@storybook/react";
import { Stepper, StepItem, StepperTrigger } from "./stepper";
import { useState } from "react";

const meta = {
  title: "Components/Reui/Stepper",
  component: Stepper,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    return (
      <Stepper activeStep={activeStep} onStepChange={setActiveStep}>
        <StepItem step={0}>
          <StepperTrigger>Step 1</StepperTrigger>
        </StepItem>
        <StepItem step={1}>
          <StepperTrigger>Step 2</StepperTrigger>
        </StepItem>
        <StepItem step={2}>
          <StepperTrigger>Step 3</StepperTrigger>
        </StepItem>
      </Stepper>
    );
  },
};

export const Vertical: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    return (
      <Stepper activeStep={activeStep} onStepChange={setActiveStep} orientation="vertical">
        <StepItem step={0}>
          <StepperTrigger>Step 1</StepperTrigger>
        </StepItem>
        <StepItem step={1}>
          <StepperTrigger>Step 2</StepperTrigger>
        </StepItem>
        <StepItem step={2}>
          <StepperTrigger>Step 3</StepperTrigger>
        </StepItem>
      </Stepper>
    );
  },
};

export const FourSteps: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(0);
    return (
      <Stepper activeStep={activeStep} onStepChange={setActiveStep}>
        <StepItem step={0}>
          <StepperTrigger>Step 1</StepperTrigger>
        </StepItem>
        <StepItem step={1}>
          <StepperTrigger>Step 2</StepperTrigger>
        </StepItem>
        <StepItem step={2}>
          <StepperTrigger>Step 3</StepperTrigger>
        </StepItem>
        <StepItem step={3}>
          <StepperTrigger>Step 4</StepperTrigger>
        </StepItem>
      </Stepper>
    );
  },
};
