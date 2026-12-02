import { it, describe } from 'node:test'
import assert from 'node:assert/strict'
import Mostarda from '@core/domain/entities/Mostarda.ts'

export default function methodsSLEEP(pet_valid: any): void {
  describe('methods: sleep()', () => {
    it('case valid — deve descansar quando possível', () => {
      const config = { ...pet_valid, energy: 20, state: 'awake' }
      const pet = new Mostarda(config)

      pet.sleep(20)

      assert.equal(pet.energy, 40)
    })

    it('case valid — deve descansar até o limite exato de 100', () => {
      const config = { ...pet_valid, energy: 30, state: 'awake' }
      const pet = new Mostarda(config)

      pet.sleep(70)

      assert.equal(pet.energy, 100)
    })

    it('case invalid — não deve permitir dormir se energia > 40', () => {
      const config = { ...pet_valid, energy: 41 }
      const pet = new Mostarda(config)

      assert.throws(() => pet.sleep(10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, "Mostarda ainda está com muita energia (41). Precisa estar com 40 ou menos.")
        return true
      })
    })

    it('case invalid — não deve permitir dormir se já está dormindo', () => {
      const config = { ...pet_valid, state: 'sleeping' as any }
      const pet = new Mostarda(config)

      assert.throws(() => pet.sleep(10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Mostarda já está dormindo.')
        return true
      })
    })

    it('case invalid — não deve permitir dormir enquanto come', () => {
      const config = { ...pet_valid, state: 'eating' as any }
      const pet = new Mostarda(config)

      assert.throws(() => pet.sleep(10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Não dá para dormir enquanto come!')
        return true
      })
    })

    it('case invalid — não deve permitir dormir além do máximo de energia', () => {
      const config = { ...pet_valid, energy: 30, state: 'awake' }
      const pet = new Mostarda(config)

      assert.throws(() => pet.sleep(80), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Não é possível dormir além do limite. Faltam 70 pontos de energia.')
        return true
      })
    })
  })
}
