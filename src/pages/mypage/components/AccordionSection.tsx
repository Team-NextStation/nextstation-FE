import SettingArrow from "@/assets/setting-arrow.svg?react";

type MenuItem = {
  label: string;
  onClick?: () => void;
};

export default function AccordionSection({
  title,
  items,
  isOpen,
  onToggle,
  onClick,
}: {
  title: string;
  items: MenuItem[];
  isOpen: boolean;
  onToggle: () => void;
  onClick?: () => void;
}) {
  const hasItems = items.length > 0;

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={hasItems ? onToggle : onClick}
        className={`flex justify-between items-center py-1 ${
          isOpen ? "border-b border-gray-50" : ""
        }`}
      >
        <span className="text-body-01 text-gray-70 font-semibold leading-[1.4] tracking-[-0.35px]">
          {title}
        </span>
        {hasItems && (
          <SettingArrow
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-90" : ""
            }`}
          />
        )}
      </button>
      {hasItems && (
        <div
          className="grid transition-all duration-300"
          style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col gap-3 pt-3 pb-2">
              {items.map((item) => (
                <li key={item.label}>
                  <button
                    className="text-body-01 text-gray-70 font-semibold leading-[1.4] tracking-[-0.35px]"
                    onClick={item.onClick}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
