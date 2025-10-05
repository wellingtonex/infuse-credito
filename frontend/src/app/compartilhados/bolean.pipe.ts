import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: "bol",
})
export class BoleanPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (value === "" || value === null) {
      return "";
    }

    if (!!value) {
      return "Sim";
    } else {
      return "Não";
    }
  }
}
