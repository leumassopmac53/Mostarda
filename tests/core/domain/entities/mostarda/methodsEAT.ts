import { it, describe } from 'node:test'
import assert from 'node:assert/strict'
import Mostarda from '@core/domain/entities/Mostarda.ts'

export default function methodsEAT(pet_valid: any): void {
  describe('methods: eat()', () => {
    it('case valid — deve alimentar quando possível', () => {
      const config = { ...pet_valid, satiety: 60, state: 'awake' }
      const pet = new Mostarda(config)

      pet.eat(20)

      assert.equal(pet.satiety, 80)
    })

    it('case valid — deve alimentar até o limite exato de 100', () => {
      const config = { ...pet_valid, satiety: 80, state: 'awake' }
      const pet = new Mostarda(config)

      pet.eat(20)

      assert.equal(pet.satiety, 100)
    })

    it('case invalid — não deve comer se satiety já é 100', () => {
      const pet = new Mostarda({...pet_valid, satiety: 100})

      assert.throws(() => pet.eat(10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Mostarda já está com a saciedade no máximo (100).')
        return true
      })
    })

    it('case invalid — não deve permitir comer além do limite de saciedade', () => {
      const config = { ...pet_valid, satiety: 85, state: 'awake' }
      const pet = new Mostarda(config)

      assert.throws(() => pet.eat(30), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Não é possível comer além do limite.')
        return true
      })
    })

    it('case invalid — não deve permitir comer enquanto dorme', () => {
      const config = { ...pet_valid, state: 'sleeping' as any }
      const pet = new Mostarda(config)

      assert.throws(() => pet.eat(10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Mostarda está dormindo e não pode comer agora.')
        return true
      })
    })
  })
}
