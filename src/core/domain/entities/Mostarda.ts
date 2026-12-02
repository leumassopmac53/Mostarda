import { DomainError } from '@errors/DomainError.ts'

type Config = {
  myName: string,
  width: number,
  height: number,

  state: string,
  happiness: number,
  satiety: number,
  energy: number
}

export default class Mostarda {
  #myName: string = 'Mostarda'
  #width: number = 64
  #height: number = 64

  #states: {
    awake: string,
    sleeping: string,
    eating: string,
    playing: string
  } = {
      awake: 'awake',
      sleeping: 'sleeping',
      eating: 'eating',
      playing: 'playing'
    }

  #state: string | undefined = this.#states.awake
  #energy: number = 100
  #satiety: number = 100
  #happiness: number = 100

  // CONSTRUCTOR

  constructor(config: Config) {
    this.#validate(config)

    const {myName, width, height, state, happiness, satiety, energy} = config

    this.#myName = myName
    this.#width = width
    this.#height = height
    this.#state = state
    this.#happiness = happiness
    this.#satiety = satiety
    this.#energy = energy
  }

  // VALIDATE

  #validate(config: Config): void {
    function existProp(prop: string, msm: string): void {
      if (!Object.hasOwn(config, prop)) throw new DomainError(msm)
    }

    function validateType(prop: keyof Config, type: string, message: string): void {
      const t = typeof config[prop]

      if (t === 'number') {
        if (t !== type) throw new DomainError(message)
        if (!Number.isFinite(config[prop])) throw new DomainError(message)
      }

      if (t !== type) throw new DomainError(message)
    }

    function valueOutScope(prop: string|number, scope: (string|number)[], message: string): void {
      if(!scope.includes(prop)) throw new DomainError(message)
    }

    function valueOutScopeMinMax(prop: number, message: string): void {
      if(prop > 100) throw new DomainError(message)
      if(prop < 0) throw new DomainError(message)
    }

    if (typeof config !== 'object') throw new DomainError(`${config} não é um objeto}`)
    if (config == null) throw new DomainError(`${config} não é um objeto}`)

    existProp('myName', 'falta a propriedade myName')

    existProp('width', 'falta a propriedade width')
    existProp('height', 'falta a propriedade height')

    existProp('state', 'falta a propriedade state')
    existProp('happiness', 'falta a propriedade happiness')
    existProp('satiety', 'falta a propriedade satiety')
    existProp('energy', 'falta a propriedade energy')

    Object.keys(config).forEach(k => {
      if (![
        'myName',
        'width',
        'height',
        'state',
        'happiness',
        'satiety',
        'energy'
      ].includes(k)) throw new DomainError(`propriedade ${k} fora do escopo`)
    })
    
    validateType('myName', 'string', 'tipo do myName inválido')

    validateType('width', 'number', 'tipo do width inválido')
    validateType('height', 'number', 'tipo do height inválido')

    validateType('state', 'string', 'tipo do state inválido')
    validateType('happiness', 'number', 'tipo do happiness inválido')
    validateType('satiety', 'number', 'tipo do satiety inválido')
    validateType('energy', 'number', 'tipo do energy inválido')


    const { state, width, height, satiety, happiness, energy } = config

    valueOutScope(state, ['eating','sleeping','playing','awake'], 'valor do state fora do escopo')
    valueOutScope(width, [64, 32, 16], 'valor do width fora do escopo')
    valueOutScope(height, [64, 32, 16], 'valor do height fora do escopo')

    valueOutScopeMinMax(happiness, 'valor do happiness além dos limites')
    valueOutScopeMinMax(satiety, 'valor do satiety além dos limites')
    valueOutScopeMinMax(energy, 'valor do energy além dos limites')

    if(this.#myName.length > 50) throw new DomainError('id grande demais')
  }

  // METHODS

  eat(points: number): void {
    if (this.#state === this.#states.sleeping)
      throw new DomainError('Mostarda está dormindo e não pode comer agora.')

    if (this.#satiety === 100)
      throw new DomainError(
        'Mostarda já está com a saciedade no máximo (100).'
      )

    if (this.#satiety + points > 100)
      throw new DomainError(
        'Não é possível comer além do limite.'
      )

    this.#satiety += points
  }

  sleep(points: number): void {
    if (this.#state === this.#states.sleeping)
      throw new DomainError('Mostarda já está dormindo.')

    if (this.#state === this.#states.eating)
      throw new DomainError('Não dá para dormir enquanto come!')

    if (this.#energy > 40)
      throw new DomainError(
        'Mostarda ainda está com muita energia (' +
        this.#energy +
        '). Precisa estar com 40 ou menos.'
      )

    if (this.#energy + points > 100)
      throw new DomainError(
        'Não é possível dormir além do limite. Faltam ' +
        (100 - this.#energy) +
        ' pontos de energia.'
      )

    this.#energy += points
  }

  play(
    pointsOfHappy: number,
    pointsOfEnergy: number
  ): void {
    if (this.#state === this.#states.sleeping)
      throw new DomainError('Mostarda está dormindo e não pode brincar.')

    if (this.#state === this.#states.eating)
      throw new DomainError('Não dá para brincar enquanto come!')

    if (this.#happiness === 100)
      throw new DomainError(
        'Mostarda já está com a felicidade no máximo (100).'
      )

    if (this.#energy < 20)
      throw new DomainError(
        'Mostarda está muito cansado para brincar. Precisa ter pelo menos 20 de energia.'
      )

    if (this.#energy - pointsOfEnergy < 0) throw new DomainError('Gasto de energia muito alto pro Mostarda brincar')
      
    if (this.#happiness + pointsOfHappy > 100) throw new DomainError('Felicidade muuto alta pro mostarda')

    this.#energy -= pointsOfEnergy
    this.#happiness += pointsOfHappy
  }

  // GETTERS

  get myName(): string {
    return this.#myName
  }

  get width(): number {
    return this.#width
  }

  get height(): number {
    return this.#height
  }

  get state(): string | undefined {
    return this.#state
  }

  get happiness(): number {
    return this.#happiness
  }

  get satiety(): number {
    return this.#satiety
  }

  get energy(): number {
    return this.#energy
  }
}