import { useEffect } from "react";
import { createPortal } from "react-dom";
import css from "./Sidebar.module.css";

interface SidebarProps {
  onClose: () => void;
}

function Sidebar({ onClose }: SidebarProps) {
  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      console.log(event.code);
      if (event.code === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeydown);

    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [onClose]);

  return createPortal(
    <div className={css.wrapper}>
      <div className={css.sidebar}>
        <button onClick={onClose}>Close</button>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere
          voluptatum culpa modi? Quaerat repellat sit error officia dolore?
          Suscipit nisi aliquam voluptates accusamus repellat illo expedita
          necessitatibus laudantium animi quo?
        </p>
      </div>
    </div>,
    document.getElementById("sidebar-root")!,
  );
}

export default Sidebar;
