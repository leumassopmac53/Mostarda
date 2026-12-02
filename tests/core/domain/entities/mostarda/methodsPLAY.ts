import { it, describe } from 'node:test'
import assert from 'node:assert/strict'
import Mostarda from '@core/domain/entities/Mostarda.ts'

export default function methodsPLAY(pet_valid: any): void {
  describe('methods: play()', () => {
    it('case valid — deve brincar e gastar energia normalmente', () => {
      const config = { ...pet_valid, happiness: 40, energy: 60, state: 'awake' }
      const pet = new Mostarda(config)

      pet.play(20, 15)

      assert.equal(pet.happiness, 60)
      assert.equal(pet.energy, 45)
    })

    it('case valid — deve funcionar com estado playing', () => {
      const config = { ...pet_valid, happiness: 50, energy: 60, state: 'playing' as any }
      const pet = new Mostarda(config)

      pet.play(10, 10)

      assert.equal(pet.happiness, 60)
      assert.equal(pet.energy, 50)
    })

    it('case invalid — não deve permitir brincar se happiness já é 100', () => {
      const pet = new Mostarda({...pet_valid, happiness: 100} as any)

      assert.throws(() => pet.play(10, 10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Mostarda já está com a felicidade no máximo (100).')
        return true
      })
    })

    it('case invalid — não deve permitir brincar se energy < 20', () => {
      const config = { ...pet_valid, energy: 19 }
      const pet = new Mostarda(config)

      assert.throws(() => pet.play(10, 10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Mostarda está muito cansado para brincar. Precisa ter pelo menos 20 de energia.')
        return true
      })
    })

    it('case invalid — não deve permitir brincar enquanto dorme', () => {
      const config = { ...pet_valid, state: 'sleeping' as any }
      const pet = new Mostarda(config)

      assert.throws(() => pet.play(10, 10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Mostarda está dormindo e não pode brincar.')
        return true
      })
    })

    it('case invalid — não deve permitir brincar enquanto come', () => {
      const config = { ...pet_valid, state: 'eating' as any }
      const pet = new Mostarda(config)

      assert.throws(() => pet.play(10, 10), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Não dá para brincar enquanto come!')
        return true
      })
    })

    it('case invalid — não deve permitir brincar se gasto de energia causa déficit', () => {
      const config = { ...pet_valid, happiness: 50, energy: 30, state: 'awake' }
      const pet = new Mostarda(config)

      assert.throws(() => pet.play(10, 35), (err: any) => {
        assert.equal(err.name, 'DomainError')
        assert.equal(err.message, 'Gasto de energia muito alto pro Mostarda brincar')
        return true
      })
    })
  })
}
