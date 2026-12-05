import { DomainError } from '@errors/DomainError.ts'

type Config = {
  id: string,
  points: number,
  nameFood: string,
  category: string,
  price: number

}

class Food{
  #id: string
  #points: number
  #nameFood: string
  #category: string
  #price: number

  // VALIDATE

  #validate(config: Config){
    if(typeof config !== 'object') throw new DomainError(`${config} isn't object`)
    if(config === null) throw new DomainError(`${config} isn't object`)
    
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

    function valideLength(prop: string, leng: number, message: string): void {
      if(prop.trim().length === 0) throw new DomainError('propriedade não pode ser vazia')
      if(prop.length > leng) throw new DomainError(message)
    }
    
    function valideMinMax(prop: number, max: number, min: number, message: string): void {
      if(prop > max) throw new DomainError(message)
      if(prop < min) throw new DomainError(message)
    }

    existProp('id', 'falta a propriedade id')
    existProp('nameFood', 'falta a propriedade nameFood')
    existProp('points', 'falta a propriedade points')
    existProp('price', 'falta a propriedade price')
    existProp('category', 'falta a propriedade category')

    Object.keys(config).forEach(k =>{
      if(![
        'id',
        'nameFood',
        'points',
        'price',
        'category'
      ].includes(k)) throw new DomainError(`propriedade ${k} fora do escopo`)
    })

    validateType('id', 'string', 'tipo do id ínvalido')
    validateType('nameFood', 'string', 'tipo do nameFood ínvalido')
    validateType('points', 'number', 'tipo do points ínvalido')
    validateType('price', 'number', 'tipo do price ínvalido')
    validateType('category', 'string', 'tipo do category ínvalido')

    const {id, nameFood, points, price, category} = config

    valideLength(id, 50, 'tamanho do id invalido máximo 50')
    valideLength(nameFood, 30, 'tamanho do nameFood invalido máximo 30')
    valideLength(category, 20, 'tamanho do category invalido máximo 20')

    valideMinMax(points, 100, 0, 'valor do points invalido, (0 á 100)')
    valideMinMax(price, 100, 0, 'valor do price invalido, (0 á 100)')
  }

  // CONSTRUCTOR

  constructor(config: Config) {
    this.#validate(config)
    
    const {id, nameFood, points, price, category} = config

    
    this.#id = id
    this.#nameFood = nameFood
    this.#price = price
    this.#points = points
    this.#category = category
  }

  // GETTERS

  get id() {
    return this.#id
  }
  
  get nameFood() {
    return this.#nameFood
  }
  
  get points() {
    return this.#points
  }
  
  get price() {
    return this.#price
  }
  
  get category() {
    return this.#category
  }
}

export default Food