import { sliceArray, splice, forEach } from './sample.js'

describe('sliceArray', () => {

    test('отримання частини масиву', () => {
        expect(sliceArray([1,2,3,4,5],1,3)).toEqual([2,3])
    })

    test('отримання всього масиву', () => {
        expect(sliceArray([1,2,3],0,3)).toEqual([1,2,3])
    })

    test('порожній результат', () => {
        expect(sliceArray([1,2],0,0)).toEqual([])
    })

    test('один елемент', () => {
        expect(sliceArray([5,6,7],1,2)).toEqual([6])
    })

    test('кінець за межами масиву', () => {
        expect(sliceArray([1,2],0,10)).toEqual([1,2])
    })

})

describe('splice', () => {

    test('видалення елемента', () => {
        expect(splice([1,2,3],1,1)).toEqual([2])
    })

    test('додавання елемента', () => {
        const arr = [1,2]
        splice(arr,1,0,5)
        expect(arr).toEqual([1,5,2])
    })

    test('заміна елемента', () => {
        const arr = [1,2]
        splice(arr,1,1,7)
        expect(arr).toEqual([1,7])
    })

    test('видалення двох', () => {
        expect(splice([1,2,3,4],1,2)).toEqual([2,3])
    })

    test('нічого не видалено', () => {
        expect(splice([1,2],0,0)).toEqual([])
    })

})

describe('forEach', () => {

    test('сума чисел', () => {
        let sum = 0

        forEach([1,2,3], num => sum += num)

        expect(sum).toBe(6)
    })

    test('множення', () => {
        let result = []

        forEach([2,3], x => result.push(x * 2))

        expect(result).toEqual([4,6])
    })

    test('порожній масив', () => {
        let count = 0

        forEach([], () => count++)

        expect(count).toBe(0)
    })

    test('рядки', () => {
        let text = ''

        forEach(['a','b'], x => text += x)

        expect(text).toBe('ab')
    })

    test('кількість викликів', () => {
        let count = 0

        forEach([1,2,3], () => count++)

        expect(count).toBe(3)
    })

})