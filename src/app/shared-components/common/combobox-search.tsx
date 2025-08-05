import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import clsx from "clsx";
import type { ChangeEvent } from "react";

interface BaseItem {
  id: string | number;
}

type ComboboxSearchProps<T extends BaseItem> = {
  data: T[];
  defaultValue: T | undefined;
  value: T | undefined;
  labelKey: keyof T;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSelected: (val: T | null) => void;
  onClose: () => void;
};

const ComboboxSearch = <T extends BaseItem>({
  data,
  defaultValue,
  value,
  labelKey,
  onChange,
  onSelected,
  onClose,
}: ComboboxSearchProps<T>) => {
  return (
    <Combobox
      value={value ?? defaultValue}
      onChange={onSelected}
      onClose={onClose}
    >
      <div className="relative">
        <ComboboxInput
          className={clsx(
            "w-full rounded-lg border border-zinc-600 bg-zinc-800 py-2.5 pr-8 pl-4 text-sm/6 text-zinc-100",
            "focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200"
          )}
          displayValue={(item: T) => String(item?.[labelKey])}
          onChange={onChange}
        />
        <ComboboxButton className="group absolute inset-y-0 right-0 px-2.5">
          <ChevronDownIcon className="size-5 fill-zinc-400 group-data-[hover]:fill-white" />
        </ComboboxButton>
      </div>

      <ComboboxOptions
        anchor="bottom"
        transition
        className={clsx(
          "w-[var(--input-width)] -scrollbar rounded-xl border border-zinc-700 p-1 [--anchor-gap:var(--spacing-1)] empty:invisible",
          "bg-zinc-800 shadow-lg",
          "transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0"
        )}
      >
        {data.map((item) => (
          <ComboboxOption
            key={item.id}
            value={item}
            className="group flex cursor-default items-center gap-2 rounded-lg py-2 px-3 select-none data-[focus]:bg-white/10"
          >
            <CheckIcon className="invisible size-5 fill-blue-500 group-data-[selected]:visible" />
            <div className="text-sm/6 text-zinc-100 group-data-[focus]:text-white">{String(item[labelKey])}</div>
          </ComboboxOption>
        ))}
      </ComboboxOptions>
    </Combobox>
  );
};

export default ComboboxSearch;
