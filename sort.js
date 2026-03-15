const persons = ['rakib', ' nokib', 'sakib']

const sortedPersons = persons.sort();
console.log(sortedPersons)


// sort >> 


//const numbers = [4, 7, 2, 8, 3, 6];
const numbers = [4, 7, 12, 8, 43, 6, 1];

/**
 * 
 *Ascending ----> smaller to larger : [2, 3 4 6 8 ]

 Descending ---> larger to smaller : [ 8 7 6 4 3 2 ]
 */

const numbers_asc = numbers.sort()
console.log(numbers_asc);


/**
 * 
 * 
 * জাভাস্ক্রিপ্টে, অ্যারে উপাদান সাজানোর প্রাথমিক পদ্ধতি হল Array.prototype.sort()। এই পদ্ধতিটি একটি অ্যারেকে জায়গায় সাজায় এবং সাজানোর ক্রম নির্ধারণের জন্য একটি ঐচ্ছিক compareFunctionগ্রহণ করে। একটি নতুন, অ-পরিবর্তিত বিকল্প হল Array.prototype.toSorted(), যা একটি নতুন সাজানো অ্যারে প্রদান করে।
 */