function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1} - ${array[i]}`)
  }
}

function calculateEngravingPrice(message, pricePerWord) {
  const words = message.split(' ')
  return words.length * pricePerWord
}

function findLongestWord(string) {
  const words = string.split(' ')
  let longest = words[0]
  for (const word of words) {
    if (word.length > longest.length) {
      longest = word
    }
  }
  return longest
}

function formatString(string) {
  return string.length <= 40 ? string : string.slice(0, 40) + '...'
}

function checkForSpam(message) {
  const msg = message.toLowerCase()
  return msg.includes('spam') || msg.includes('sale')
}

let input
const numbers = []
let total = 0

do {
  input = prompt('Введіть число')
  if (input === null) break
  const number = Number(input)
  if (isNaN(number)) {
    alert('Було введено не число, попробуйте ще раз')
    continue
  }
  numbers.push(number)
} while (true)

if (numbers.length > 0) {
  for (const num of numbers) {
    total += num
  }
  console.log(`Загальна сума чисел дорівнює ${total}`)
}

const logins = ['user1', 'admin', 'guest']

function isLoginValid(login) {
  return login.length >= 4 && login.length <= 16
}

function isLoginUnique(allLogins, login) {
  return !allLogins.includes(login)
}

function addLogin(allLogins, login) {
  if (!isLoginValid(login)) {
    return 'Помилка! Логін повинен бути від 4 до 16 символів'
  }
  if (!isLoginUnique(allLogins, login)) {
    return 'Такий логін уже використовується!'
  }
  allLogins.push(login)
  return 'Логін успішно доданий!'
}
