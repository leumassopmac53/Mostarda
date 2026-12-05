import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import Food from '@core/domain/entities/Food.ts'
import { DomainError } from '@errors/DomainError.ts'

type Config = {
  id: string
  points: number
  nameFood: string
  category: string
  price: number
}

describe('Food Entity', () => {
  const validConfig: Config = {
    id: 'food-01',
    points: 50,
    nameFood: 'Pizza',
    category: 'Fast Food',
    price: 30
  }

  describe('Valid cases', () => {
    it('should create a Food instance', () => {
      const food = new Food(validConfig)

      assert.ok(food instanceof Food)
    })

    it('should preserve all properties', () => {
      const food = new Food(validConfig)

      assert.equal(food.id, validConfig.id)
      assert.equal(food.points, validConfig.points)
      assert.equal(food.nameFood, validConfig.nameFood)
      assert.equal(food.category, validConfig.category)
      assert.equal(food.price, validConfig.price)
    })

    it('should accept minimum and maximum numeric values', () => {
      const min = new Food({
        ...validConfig,
        points: 0,
        price: 0
      })

      const max = new Food({
        ...validConfig,
        points: 100,
        price: 100
      })

      assert.equal(min.points, 0)
      assert.equal(min.price, 0)
      assert.equal(max.points, 100)
      assert.equal(max.price, 100)
    })

    it('should accept maximum string lengths', () => {
      const food = new Food({
        id: 'a'.repeat(50),
        nameFood: 'a'.repeat(30),
        category: 'a'.repeat(20),
        points: 50,
        price: 50
      })

      assert.equal(food.id.length, 50)
      assert.equal(food.nameFood.length, 30)
      assert.equal(food.category.length, 20)
    })
  })

  describe('Invalid cases', () => {
    it('should reject null configuration', () => {
      assert.throws(
        () => new Food(null as unknown as Config),
        DomainError
      )
    })

    it('should reject missing properties', () => {
      const properties: (keyof Config)[] = [
        'id',
        'nameFood',
        'points',
        'price',
        'category'
      ]

      for (const prop of properties) {
        const config: Record<string, unknown> = {
          ...validConfig
        }

        delete config[prop]

        assert.throws(
          () => new Food(config as unknown as Config),
          DomainError
        )
      }
    })

    it('should reject properties outside the scope', () => {
      const config = {
        ...validConfig,
        extra: 'invalid'
      }

      assert.throws(
        () => new Food(config as unknown as Config),
        DomainError
      )
    })

    it('should reject invalid property types', () => {
      const invalidConfigs: unknown[] = [
        { ...validConfig, id: 123 },
        { ...validConfig, nameFood: 123 },
        { ...validConfig, points: '50' },
        { ...validConfig, price: '30' },
        { ...validConfig, category: 123 }
      ]

      for (const config of invalidConfigs) {
        assert.throws(
          () => new Food(config as Config),
          DomainError
        )
      }
    })

    it('should reject empty strings', () => {
      const invalidConfigs: Config[] = [
        { ...validConfig, id: '' },
        { ...validConfig, nameFood: '' },
        { ...validConfig, category: '' },
        { ...validConfig, id: '   ' },
        { ...validConfig, nameFood: '   ' },
        { ...validConfig, category: '   ' }
      ]

      for (const config of invalidConfigs) {
        assert.throws(() => new Food(config), DomainError)
      }
    })

    it('should reject strings exceeding maximum length', () => {
      const invalidConfigs: Config[] = [
        { ...validConfig, id: 'a'.repeat(51) },
        { ...validConfig, nameFood: 'a'.repeat(31) },
        { ...validConfig, category: 'a'.repeat(21) }
      ]

      for (const config of invalidConfigs) {
        assert.throws(() => new Food(config), DomainError)
      }
    })

    it('should reject points outside the range 0-100', () => {
      const invalidValues = [-1, 101, NaN, Infinity, -Infinity]

      for (const points of invalidValues) {
        assert.throws(
          () => new Food({ ...validConfig, points }),
          DomainError
        )
      }
    })

    it('should reject prices outside the range 0-100', () => {
      const invalidValues = [-1, 101, NaN, Infinity, -Infinity]

      for (const price of invalidValues) {
        assert.throws(
          () => new Food({ ...validConfig, price }),
          DomainError
        )
      }
    })
  })
})
