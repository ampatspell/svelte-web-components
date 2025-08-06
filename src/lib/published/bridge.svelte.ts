export type Size = {
  width: number;
  height: number;
};

export class Bridge {
  name = $state('hello');
  size = $state<Size>({ width: 0, height: 0 });
}

export const bridge = new Bridge();
