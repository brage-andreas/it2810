import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ArtistSort, SortKeyLabelMap, SortKeySchema } from "../pages/ArtistListPage/ArtistSort.tsx";

// AI DECLARATION: Mock AI generated
vi.mock("../components/catalyst-ui/Listbox.tsx", () => {
  const Listbox = ({ children, onChange }: { children: React.ReactNode; onChange: (value: null | string) => void }) => {
    return (
      <div>
        <button
          aria-label="listbox-button"
          onClick={() => {
            onChange("name_asc");
          }}
        >
          Open
        </button>
        <div>{children}</div>
      </div>
    );
  };

  const ListboxOption = ({ children, value }: { children: React.ReactNode; value: string }) => {
    return (
      <button aria-label={`option-${value}`} data-value={value}>
        {children}
      </button>
    );
  };

  const ListboxLabel = ({ children }: { children: React.ReactNode }) => {
    return <span>{children}</span>;
  };

  return {
    Listbox,
    ListboxLabel,
    ListboxOption,
  };
});

describe("ArtistSort", () => {
  it("renders all sort options", () => {
    const onChange = vi.fn();
    const setSort = vi.fn();

    render(<ArtistSort onChange={onChange} setSort={setSort} sort={null} />);

    for (const key of SortKeySchema.options) {
      expect(screen.getByLabelText(`option-${key}`)).toBeInTheDocument();
      expect(screen.getByText(SortKeyLabelMap[key])).toBeInTheDocument();
    }
  });

  it("calls setSort when a new option is selected", () => {
    const onChange = vi.fn();
    const setSort = vi.fn();

    render(<ArtistSort onChange={onChange} setSort={setSort} sort={null} />);

    fireEvent.click(screen.getByLabelText("listbox-button"));

    expect(setSort).toHaveBeenCalledWith("name_asc");
  });
});
