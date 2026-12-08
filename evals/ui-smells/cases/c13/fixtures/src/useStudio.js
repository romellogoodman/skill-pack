import { useEffect, useState } from "react";

const empty = { classes: [], members: [], kilns: [], queue: [], invoices: [], studio: {} };

export function useStudio() {
  const [data, setData] = useState(empty);

  useEffect(() => {
    fetch("/api/studio")
      .then((res) => res.json())
      .then(setData);
  }, []);

  const post = (path, body) =>
    fetch(`/api/${path}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body ?? {}),
    })
      .then((res) => res.json())
      .then(setData);

  return {
    ...data,
    newClass: () => post("classes"),
    invite: () => post("members/invite"),
    load: () => post("kilns/load"),
    remind: (number) => post("invoices/remind", { number }),
    save: (studio) => post("studio", studio),
  };
}
