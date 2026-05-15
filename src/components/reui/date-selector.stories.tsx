import type { Meta, StoryObj } from "@storybook/react";
import { DateSelector } from "./date-selector";
import { useState } from "react";

const meta = {
  title: "Components/Reui/DateSelector",
  component: DateSelector,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof DateSelector>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = useState<Date | undefined>();
    return (
      <DateSelector
        value={date}
        onChange={setDate}
        i18n={{
          selectDate: "Select Date",
          apply: "Apply",
          cancel: "Cancel",
          clear: "Clear",
          today: "Today",
          filterTypes: {
            is: "is",
            before: "before",
            after: "after",
            between: "between",
          },
        }}
      />
    );
  },
};

export const WithInitialDate: Story = {
  render: () => {
    const [date, setDate] = useState<Date>(new Date());
    return (
      <DateSelector
        value={date}
        onChange={setDate}
        i18n={{
          selectDate: "Select Date",
          apply: "Apply",
          cancel: "Cancel",
          clear: "Clear",
          today: "Today",
          filterTypes: {
            is: "is",
            before: "before",
            after: "after",
            between: "between",
          },
        }}
      />
    );
  },
};
