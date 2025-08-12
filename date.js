 const today = new Date();
 const date = new Date('2062-10-29')
 console.log(date.getMonth()); 
 
 //string dile 1 theke suru hou ar number dile index er man onujaiee

 const specificDate = new Date(2091, 0, 26)
 console.log(specificDate);
 specificDate.setMonth(10);
//  console.log(specificDate);
 console.log(specificDate.toLocaleString());