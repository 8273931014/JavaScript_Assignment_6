// Q1. Find the Smaller Angle
// PrepBuddy has an analog clock which consists of two hands one for hour and another for minute. She wants to calculate the
// shorter angle formed between hour and minute hand at any given time.
// Note: You have to complete Minimal_Angle function. No need to take any input.

                    let hour = Number(prompt("Enter hour :"))
                    let min = Number(prompt("Enter min :"))
                    function Angle(hour, min){
                    let hourangle = (hour % 12)*30 + min * 0.5;
                    let minangle = min * 6;
                    let angle = Math.abs(hourangle - minangle)
                    if(angle > 180){
                        angle = 360 - angle;
                    }
                    return angle;
                }


                console.log(Angle(hour,min));

// Q2. Check whether the year is Leap year or not.
// Write a program which takes an year N as input from the user and find out whether the given year is a Leap Year or not.
// Note: You have to complete Check_Leap function. No need to take any input. 

                        let year = Number(prompt("Enter year : "))
                        function leap(year){
                            if(year%400==0 || (year%4==0 && year%100!=0)){
                                return "Leap Year"
                            } else{
                                return "Non Leap Year"
                            }
                        }

                        console.log(leap(year));


// Q3. Perfect Number Check.
// Have you heard of Perfect numbers? If not let me tell you what is it, Perfect Numbers are integers that are equal to the sum
// of all its divisors except that number itself.
// Now, You are given an integer N, write a program to check whether the given number is a Perfect Number or not.
// Note: You have to complete Perfect _Check function. No need to take any input.

                           let N = Number(prompt("Enter the Number : "))
                           function Perfect(N){
                            let sum = 0;
                            for(let i = 0 ; i< N; i++){
                                if(N%i==0){
                                    sum += i
                                } 
                            }
                                    if(sum == N){
                                        return "Yes"
                                    }else{
                                        return "No"
                                    }
                           }  
                            console.log(Perfect(N))

// Q4. Reverse a Number.
// Write a program which takes a numebr N as input from the user and You need to reverse the number.
// Note: You have to complete Reverse_Number function. No need to take any input.

                                let num = Number(prompt("Enter the number"))
                                function rev(N){
                                    let rem = 0;
                                    while(N!=0){
                                        let div = N%10;
                                        rem = rem * 10 +  div;
                                        N = Math.floor(N/10);
                                    }
                                    return rem;
                                }

                                console.log(rev(num))


// Q5. Substring Check.
// You are given two strings S1 and S2, you need to check whether the string S1 is a substring of string S2 or not.
// Note: You have to complete Substring_Check function. No need to take any input.

                                let sub1 = "Hii this is Prepbuddy"
                                let sub2 = "Prepbuddy"
                                function substr(sub1, sub2){
                                   if(sub1.includes(sub2)){
                                    return "YES"
                                   }
                                   else{
                                    return "NO"
                                   }
                                }
                                console.log(substr(sub1,sub2));