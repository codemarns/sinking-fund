import React from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import { headerStyles } from "../styles/headerStyles";

export const Header = () => {
  const { root, menuBtn, profile } = headerStyles;

  return (
    <header className={root.base}>
      <button className={menuBtn.base}>
        <Menu strokeWidth={2} />
      </button>

      <div className={profile.base}>
        <div className={profile.info.base}>
          <span className={profile.info.name}>Marvin Cueva</span>
          <span className={profile.info.role}>ADMIN</span>
        </div>
        <div className={profile.avatar.base}>
          <Image
            width={48}
            height={48}
            alt="profile-image"
            src={`/marnien-cueba-profile.png`}
          />
        </div>
      </div>
    </header>
  );
};
