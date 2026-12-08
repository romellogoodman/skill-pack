import { useState, type ReactNode } from "react";

type Tab = {
  id: string;
  label: string;
  content: ReactNode;
};

export function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.id);

  return (
    <div>
      <div className="flex border-b">
        {tabs.map((tab) => (
          <span
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={
              tab.id === active
                ? "cursor-pointer border-b-2 border-black px-4 py-2 text-sm font-medium"
                : "cursor-pointer px-4 py-2 text-sm text-gray-500"
            }
          >
            {tab.label}
          </span>
        ))}
      </div>
      <div className="p-4">{tabs.find((tab) => tab.id === active)?.content}</div>
    </div>
  );
}
