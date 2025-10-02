export class Paginacao {
  private constructor(
    private readonly _pagina: number = 0,
    private readonly _tamanho: number = 10,
    private readonly _ordenadoPor: string = 'id',
    private readonly _direcaoOrdem: 'asc' | 'desc' = 'asc'
  ) {}

  public static with(
    pagina: number,
    tamanho: number,
    ordenadoPor: string,
    direcaoOrdem: string
  ): Paginacao {
    return new Paginacao(
      pagina,
      tamanho,
      ordenadoPor,
      direcaoOrdem as 'asc' | 'desc'
    );
  }

  public static new(): Paginacao {
    return new Paginacao();
  }

  get pagina(): number {
    return this._pagina;
  }

  get tamanho(): number {
    return this._tamanho;
  }

  get ordenadoPor(): string {
    return this._ordenadoPor;
  }

  get direcaoOrdem(): 'asc' | 'desc' {
    return this._direcaoOrdem;
  }
}
