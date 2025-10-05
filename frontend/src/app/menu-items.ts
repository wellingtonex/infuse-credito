import { Type } from "@angular/core";

export type MenuItem = {
  icon?: string;
  svgIcon?: string;
  label: string;
  route?: string;
  subItems?: MenuItem[];
  component?: Type<unknown>;
};

export const menuItems: MenuItem[] = [
  {
    svgIcon: "credito",
    label: "Creditos constituídos",
    route: "creditos-constituidos",
  },
];
