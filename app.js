"use strict";
/* CodeShikha — original lessons, written for beginners. English + বাংলা. */
const LANGS=[
 {id:"c",name:"C",tag:"The mother of languages",bn:"সব ভাষার মা"},
 {id:"python",name:"Python",tag:"Easy and friendly",bn:"সহজ ও বন্ধুসুলভ"},
 {id:"java",name:"Java",tag:"Strong and everywhere",bn:"শক্তিশালী, সব জায়গায় চলে"},
 {id:"cpp",name:"C++",tag:"Fast and powerful",bn:"দ্রুত ও শক্তিশালী"},
 {id:"js",name:"JavaScript",tag:"Runs in your browser",bn:"ব্রাউজারেই চলে"}
];
function L(lang,id,t,bn,code,lines,out){return{lang,id,t,bn,code,lines,out}}
const LESSONS=[
/* ---------- C ---------- */
L("c","intro","Hello, C!","হ্যালো, C!",`#include <stdio.h>

int main() {
    printf("Hello, Sufian!\\n");
    return 0;
}`,[
["#include <stdio.h>","Bring the input-output toolbox. printf lives there.","ইনপুট-আউটপুটের টুলবক্স আনুন। printf ওখানেই থাকে।"],
["int main() {","Every C program starts running from main.","প্রতিটি C প্রোগ্রাম main থেকে চলা শুরু করে।"],
['printf("Hello, Sufian!\\n");',"Print text on the screen. \\n means new line.","স্ক্রিনে লেখা ছাপুন। \\n মানে নতুন লাইন।"],
["return 0;","Tell the computer: finished, no error.","কম্পিউটারকে বলুন: শেষ, কোনো ভুল নেই।"],
["}","Close the main function.","main ফাংশন বন্ধ করুন।"]],"Hello, Sufian!"),
L("c","variables","Variables","ভ্যারিয়েবল",`#include <stdio.h>

int main() {
    int age = 19;
    float cgpa = 2.93;
    char grade = 'A';
    printf("Age %d CGPA %.2f Grade %c\\n", age, cgpa, grade);
    return 0;
}`,[
["int age = 19;","A box named age holding a whole number.","age নামের বাক্সে একটি পূর্ণ সংখ্যা রাখুন।"],
["float cgpa = 2.93;","float holds decimal numbers.","float দশমিক সংখ্যা রাখে।"],
["char grade = 'A';","char holds one letter, in single quotes.","char একটি অক্ষর রাখে, একক উদ্ধৃতিতে।"],
['printf("Age %d ...", age);',"%d is a placeholder for an int.","%d হলো int-এর জন্য জায়গা।"]],"Age 19 CGPA 2.93 Grade A"),
L("c","io","Input and Output","ইনপুট ও আউটপুট",`#include <stdio.h>

int main() {
    int n;
    printf("Enter a number: ");
    scanf("%d", &n);
    printf("Double is %d\\n", n * 2);
    return 0;
}`,[
["int n;","Make an empty box named n.","n নামে খালি বাক্স বানান।"],
['printf("Enter a number: ");',"Ask the user.","ব্যবহারকারীকে জিজ্ঞেস করুন।"],
['scanf("%d", &n);',"Read a number and store it in n. & means address of n.","সংখ্যা পড়ে n-এ রাখুন। & মানে n-এর ঠিকানা।"],
['printf("Double is %d\\n", n * 2);',"Print n times 2.","n-এর দ্বিগুণ ছাপুন।"]],"Enter a number: 7\nDouble is 14"),
L("c","conditions","Conditions (if / else)","শর্ত (if / else)",`#include <stdio.h>

int main() {
    int marks = 75;
    if (marks >= 40) {
        printf("Pass\\n");
    } else {
        printf("Fail\\n");
    }
    return 0;
}`,[
["int marks = 75;","Store the marks.","নম্বর রাখুন।"],
["if (marks >= 40) {","Check: is marks 40 or more?","যাচাই করুন: নম্বর ৪০ বা বেশি কি?"],
['printf("Pass\\n");',"Runs only when the check is true.","শর্ত সত্য হলেই চলবে।"],
["} else {","Otherwise, do this part.","নাহলে এই অংশটি চলবে।"]],"Pass"),
L("c","loops","Loops","লুপ",`#include <stdio.h>

int main() {
    int i;
    for (i = 1; i <= 5; i++) {
        printf("%d ", i);
    }
    return 0;
}`,[
["int i;","Counter box.","গণনার বাক্স।"],
["for (i = 1; i <= 5; i++) {","Start at 1, run while i is 5 or less, add 1 each time.","১ থেকে শুরু, i ৫ বা কম থাকলে চলবে, প্রতিবার ১ বাড়বে।"],
['printf("%d ", i);',"Print i, then a space.","i ছাপুন, তারপর ফাঁকা জায়গা।"]],"1 2 3 4 5 "),
L("c","functions","Functions","ফাংশন",`#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(4, 6);
    printf("Sum = %d\\n", result);
    return 0;
}`,[
["int add(int a, int b) {","A small machine: give two numbers, it returns an int.","ছোট মেশিন: দুটি সংখ্যা দিন, int ফেরত দেবে।"],
["return a + b;","Send back the sum.","যোগফল ফেরত পাঠান।"],
["int result = add(4, 6);","Call the machine with 4 and 6.","৪ ও ৬ দিয়ে মেশিনটি ডাকুন।"]],"Sum = 10"),
L("c","arrays","Arrays","অ্যারে",`#include <stdio.h>

int main() {
    int marks[3] = {80, 90, 70};
    int i;
    for (i = 0; i < 3; i++) {
        printf("%d ", marks[i]);
    }
    return 0;
}`,[
["int marks[3] = {80, 90, 70};","Three boxes in one row. Index starts at 0.","এক সারিতে তিনটি বাক্স। ইনডেক্স ০ থেকে শুরু।"],
["for (i = 0; i < 3; i++) {","Visit index 0, 1, 2.","ইনডেক্স ০, ১, ২-তে যান।"],
['printf("%d ", marks[i]);',"Print the value at index i.","i ইনডেক্সের মান ছাপুন।"]],"80 90 70 "),
L("c","strings","Strings","স্ট্রিং",`#include <stdio.h>
#include <string.h>

int main() {
    char name[20] = "Sufian";
    printf("Name: %s\\n", name);
    printf("Length: %d\\n", (int)strlen(name));
    return 0;
}`,[
["char name[20] = \"Sufian\";","Text is an array of letters in C.","C-তে লেখা হলো অক্ষরের অ্যারে।"],
['printf("Name: %s\\n", name);',"%s prints a string.","%s স্ট্রিং ছাপে।"],
["strlen(name)","Count the letters. Needs string.h.","অক্ষর গুনুন। string.h লাগে।"]],"Name: Sufian\nLength: 6"),
/* ---------- Python ---------- */
L("python","intro","Hello, Python!","হ্যালো, Python!",`print("Hello, Sufian!")
print("Python is easy")`,[
['print("Hello, Sufian!")',"print shows text on the screen.","print স্ক্রিনে লেখা দেখায়।"],
['print("Python is easy")',"No semicolon, no brackets needed.","সেমিকোলন লাগে না, ব্র্যাকেটও না।"]],"Hello, Sufian!\nPython is easy"),
L("python","variables","Variables","ভ্যারিয়েবল",`age = 19
cgpa = 2.93
name = "Sufian"
print(name, age, cgpa)`,[
["age = 19","Make a box named age. Python guesses the type.","age নামে বাক্স বানান। Python নিজেই ধরন বোঝে।"],
['name = "Sufian"',"Text goes in quotes.","লেখা উদ্ধৃতির ভিতরে থাকে।"],
["print(name, age, cgpa)","Print many values with commas.","কমা দিয়ে অনেক মান ছাপুন।"]],"Sufian 19 2.93"),
L("python","io","Input and Output","ইনপুট ও আউটপুট",`name = input("Your name: ")
age = int(input("Your age: "))
print("Hello", name, "next year", age + 1)`,[
['name = input("Your name: ")',"Ask and read text.","জিজ্ঞেস করে লেখা পড়ুন।"],
['age = int(input("Your age: "))',"input gives text; int() turns it into a number.","input লেখা দেয়; int() সংখ্যা বানায়।"],
['print("Hello", name, ...)',"Mix text and values.","লেখা ও মান মেশান।"]],"Your name: Sufian\nYour age: 19\nHello Sufian next year 20"),
L("python","conditions","Conditions (if / else)","শর্ত (if / else)",`marks = 75
if marks >= 40:
    print("Pass")
else:
    print("Fail")`,[
["marks = 75","Store the marks.","নম্বর রাখুন।"],
["if marks >= 40:","Check the condition. Colon starts the block.","শর্ত যাচাই করুন। কোলন ব্লক শুরু করে।"],
['    print("Pass")',"Indented lines belong to if. Spaces matter!","ইনডেন্ট করা লাইন if-এর। ফাঁকা জায়গা জরুরি!"],
["else:","Otherwise part.","নাহলে অংশ।"]],"Pass"),
L("python","loops","Loops","লুপ",`for i in range(1, 6):
    print(i, end=" ")`,[
["for i in range(1, 6):","i takes 1,2,3,4,5. range stops before 6.","i নেবে ১-৫। range ৬-এর আগে থামে।"],
['    print(i, end=" ")',"Print with a space instead of new line.","নতুন লাইনের বদলে ফাঁকা দিয়ে ছাপুন।"]],"1 2 3 4 5 "),
L("python","functions","Functions","ফাংশন",`def add(a, b):
    return a + b

result = add(4, 6)
print("Sum =", result)`,[
["def add(a, b):","def starts a function.","def ফাংশন শুরু করে।"],
["    return a + b","Send back the sum.","যোগফল ফেরত পাঠান।"],
["result = add(4, 6)","Call it and keep the answer.","ডেকে উত্তর রাখুন।"]],"Sum = 10"),
L("python","lists","Lists","লিস্ট",`marks = [80, 90, 70]
marks.append(85)
for m in marks:
    print(m, end=" ")`,[
["marks = [80, 90, 70]","A list holds many values.","লিস্টে অনেক মান থাকে।"],
["marks.append(85)","Add 85 at the end.","শেষে ৮৫ যোগ করুন।"],
["for m in marks:","Visit each value one by one.","প্রতিটি মান একে একে দেখুন।"]],"80 90 70 85 "),
L("python","strings","Strings","স্ট্রিং",`name = "Sufian"
print(name.upper())
print(len(name))
print(name[0])`,[
['name = "Sufian"',"Store text.","লেখা রাখুন।"],
["name.upper()","Make all letters capital.","সব অক্ষর বড় করুন।"],
["len(name)","Count letters.","অক্ষর গুনুন।"],
["name[0]","First letter. Index starts at 0.","প্রথম অক্ষর। ইনডেক্স ০ থেকে।"]],"SUFIAN\n6\nS"),
/* ---------- Java ---------- */
L("java","intro","Hello, Java!","হ্যালো, Java!",`public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Sufian!");
    }
}`,[
["public class Main {","Java code lives inside a class.","Java কোড ক্লাসের ভিতরে থাকে।"],
["public static void main(String[] args) {","Program starts from main.","প্রোগ্রাম main থেকে শুরু।"],
['System.out.println("Hello, Sufian!");',"Print text with a new line.","নতুন লাইনসহ লেখা ছাপুন।"]],"Hello, Sufian!"),
L("java","variables","Variables","ভ্যারিয়েবল",`public class Main {
    public static void main(String[] args) {
        int age = 19;
        double cgpa = 2.93;
        String name = "Sufian";
        System.out.println(name + " " + age + " " + cgpa);
    }
}`,[
["int age = 19;","Whole number box.","পূর্ণ সংখ্যার বাক্স।"],
["double cgpa = 2.93;","Decimal number box.","দশমিক সংখ্যার বাক্স।"],
['String name = "Sufian";',"String holds text, capital S.","String লেখা রাখে, বড় হাতের S।"],
['System.out.println(name + " " + age);',"+ joins text and values.","+ লেখা ও মান জোড়ে।"]],"Sufian 19 2.93"),
L("java","io","Input and Output","ইনপুট ও আউটপুট",`import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int n = sc.nextInt();
        System.out.println("Double is " + (n * 2));
    }
}`,[
["import java.util.Scanner;","Bring the Scanner tool for input.","ইনপুটের Scanner টুল আনুন।"],
["Scanner sc = new Scanner(System.in);","Make a scanner reading the keyboard.","কীবোর্ড পড়ার স্ক্যানার বানান।"],
["int n = sc.nextInt();","Read a whole number.","পূর্ণ সংখ্যা পড়ুন।"]],"Enter a number: 7\nDouble is 14"),
L("java","conditions","Conditions (if / else)","শর্ত (if / else)",`public class Main {
    public static void main(String[] args) {
        int marks = 75;
        if (marks >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}`,[
["int marks = 75;","Store marks.","নম্বর রাখুন।"],
["if (marks >= 40) {","Check the condition.","শর্ত যাচাই করুন।"],
['System.out.println("Pass");',"True part.","সত্য অংশ।"],
["} else {","False part.","মিথ্যা অংশ।"]],"Pass"),
L("java","loops","Loops","লুপ",`public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.print(i + " ");
        }
    }
}`,[
["for (int i = 1; i <= 5; i++) {","Start 1, run to 5, add 1 each time.","১ থেকে ৫, প্রতিবার ১ বাড়ে।"],
['System.out.print(i + " ");',"print stays on same line.","print একই লাইনে থাকে।"]],"1 2 3 4 5 "),
L("java","functions","Methods (Functions)","মেথড (ফাংশন)",`public class Main {
    static int add(int a, int b) {
        return a + b;
    }
    public static void main(String[] args) {
        System.out.println("Sum = " + add(4, 6));
    }
}`,[
["static int add(int a, int b) {","A method returning an int.","int ফেরত দেওয়া মেথড।"],
["return a + b;","Send back the sum.","যোগফল ফেরত পাঠান।"],
["add(4, 6)","Call the method.","মেথড ডাকুন।"]],"Sum = 10"),
L("java","arrays","Arrays","অ্যারে",`public class Main {
    public static void main(String[] args) {
        int[] marks = {80, 90, 70};
        for (int m : marks) {
            System.out.print(m + " ");
        }
    }
}`,[
["int[] marks = {80, 90, 70};","Array of ints.","int-এর অ্যারে।"],
["for (int m : marks) {","For-each: visit every value.","প্রতিটি মান একে একে দেখুন।"]],"80 90 70 "),
L("java","strings","Strings","স্ট্রিং",`public class Main {
    public static void main(String[] args) {
        String name = "Sufian";
        System.out.println(name.toUpperCase());
        System.out.println(name.length());
        System.out.println(name.charAt(0));
    }
}`,[
['String name = "Sufian";',"Store text.","লেখা রাখুন।"],
["name.toUpperCase()","Capital letters.","বড় হাতের অক্ষর।"],
["name.length()","Count letters.","অক্ষর গুনুন।"],
["name.charAt(0)","First letter.","প্রথম অক্ষর।"]],"SUFIAN\n6\nS"),
/* ---------- C++ ---------- */
L("cpp","intro","Hello, C++!","হ্যালো, C++!",`#include <iostream>
using namespace std;

int main() {
    cout << "Hello, Sufian!" << endl;
    return 0;
}`,[
["#include <iostream>","Bring input-output tools.","ইনপুট-আউটপুট টুল আনুন।"],
["using namespace std;","Short names like cout, no std:: needed.","cout-এর মতো ছোট নাম ব্যবহার করুন।"],
['cout << "Hello, Sufian!" << endl;',"cout prints. endl = new line.","cout ছাপে। endl = নতুন লাইন।"]],"Hello, Sufian!"),
L("cpp","variables","Variables","ভ্যারিয়েবল",`#include <iostream>
using namespace std;

int main() {
    int age = 19;
    double cgpa = 2.93;
    string name = "Sufian";
    cout << name << " " << age << " " << cgpa << endl;
    return 0;
}`,[
["int age = 19;","Whole number.","পূর্ণ সংখ্যা।"],
["string name = \"Sufian\";","string holds text.","string লেখা রাখে।"],
["cout << name << \" \" << age;","Chain values with <<.","<< দিয়ে মান জোড়ুন।"]],"Sufian 19 2.93"),
L("cpp","io","Input and Output","ইনপুট ও আউটপুট",`#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter a number: ";
    cin >> n;
    cout << "Double is " << n * 2 << endl;
    return 0;
}`,[
["int n;","Empty box.","খালি বাক্স।"],
['cout << "Enter a number: ";',"Ask the user.","জিজ্ঞেস করুন।"],
["cin >> n;","Read into n. Arrows point into the box.","n-এ পড়ুন। তীর বাক্সের দিকে।"]],"Enter a number: 7\nDouble is 14"),
L("cpp","conditions","Conditions (if / else)","শর্ত (if / else)",`#include <iostream>
using namespace std;

int main() {
    int marks = 75;
    if (marks >= 40) {
        cout << "Pass" << endl;
    } else {
        cout << "Fail" << endl;
    }
    return 0;
}`,[
["int marks = 75;","Store marks.","নম্বর রাখুন।"],
["if (marks >= 40) {","Check condition.","শর্ত যাচাই।"],
['cout << "Pass" << endl;',"True part.","সত্য অংশ।"]],"Pass"),
L("cpp","loops","Loops","লুপ",`#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << " ";
    }
    return 0;
}`,[
["for (int i = 1; i <= 5; i++) {","1 to 5, add 1 each time.","১ থেকে ৫, প্রতিবার ১ বাড়ে।"],
['cout << i << " ";',"Print i and a space.","i ও ফাঁকা ছাপুন।"]],"1 2 3 4 5 "),
L("cpp","functions","Functions","ফাংশন",`#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

int main() {
    cout << "Sum = " << add(4, 6) << endl;
    return 0;
}`,[
["int add(int a, int b) {","Function returning int.","int ফেরত দেওয়া ফাংশন।"],
["return a + b;","Send back sum.","যোগফল ফেরত।"],
["add(4, 6)","Call it.","ডাকুন।"]],"Sum = 10"),
L("cpp","arrays","Arrays & Vectors","অ্যারে ও ভেক্টর",`#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> marks = {80, 90, 70};
    marks.push_back(85);
    for (int m : marks) {
        cout << m << " ";
    }
    return 0;
}`,[
["vector<int> marks = {80, 90, 70};","A growable list of ints.","বাড়তে পারা int তালিকা।"],
["marks.push_back(85);","Add at the end.","শেষে যোগ করুন।"],
["for (int m : marks) {","Visit each value.","প্রতিটি মান দেখুন।"]],"80 90 70 85 "),
L("cpp","strings","Strings","স্ট্রিং",`#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "Sufian";
    cout << name << endl;
    cout << name.size() << endl;
    cout << name[0] << endl;
    return 0;
}`,[
['string name = "Sufian";',"Store text.","লেখা রাখুন।"],
["name.size()","Count letters.","অক্ষর গুনুন।"],
["name[0]","First letter.","প্রথম অক্ষর।"]],"Sufian\n6\nS"),
/* ---------- JavaScript ---------- */
L("js","intro","Hello, JavaScript!","হ্যালো, JavaScript!",`console.log("Hello, Sufian!");
console.log("JS runs in the browser");`,[
['console.log("Hello, Sufian!");',"console.log prints to the output.","console.log আউটপুটে ছাপে।"],
['console.log("JS runs in the browser");',"Try changing the text and press Run!","লেখা বদলে Run চাপুন!"]],"Hello, Sufian!\nJS runs in the browser"),
L("js","variables","Variables","ভ্যারিয়েবল",`let age = 19;
const name = "Sufian";
let cgpa = 2.93;
console.log(name, age, cgpa);`,[
["let age = 19;","let makes a changeable box.","let বদলানো যায় এমন বাক্স বানায়।"],
['const name = "Sufian";',"const never changes.","const কখনো বদলায় না।"],
["console.log(name, age, cgpa);","Print many values.","অনেক মান ছাপুন।"]],"Sufian 19 2.93"),
L("js","io","Input and Output","ইনপুট ও আউটপুট",`let name = "Sufian";
let age = 19;
console.log("Hello " + name);
console.log("Next year " + (age + 1));`,[
['let name = "Sufian";',"In this app we set values directly (no popup).","এই অ্যাপে সরাসরি মান বসাই (পপআপ নেই)।"],
['console.log("Hello " + name);',"+ joins text and value.","+ লেখা ও মান জোড়ে।"],
["age + 1","Brackets first, then join.","আগে ব্র্যাকেট, তারপর জোড়া।"]],"Hello Sufian\nNext year 20"),
L("js","conditions","Conditions (if / else)","শর্ত (if / else)",`let marks = 75;
if (marks >= 40) {
  console.log("Pass");
} else {
  console.log("Fail");
}`,[
["let marks = 75;","Store marks.","নম্বর রাখুন।"],
["if (marks >= 40) {","Check condition.","শর্ত যাচাই।"],
['console.log("Pass");',"True part.","সত্য অংশ।"]],"Pass"),
L("js","loops","Loops","লুপ",`let line = "";
for (let i = 1; i <= 5; i++) {
  line = line + i + " ";
}
console.log(line);`,[
['let line = "";',"Start with empty text.","খালি লেখা দিয়ে শুরু।"],
["for (let i = 1; i <= 5; i++) {","1 to 5.","১ থেকে ৫।"],
['line = line + i + " ";',"Add i to the line each time.","প্রতিবার লাইনে i যোগ করুন।"]],"1 2 3 4 5 "),
L("js","functions","Functions","ফাংশন",`function add(a, b) {
  return a + b;
}
let result = add(4, 6);
console.log("Sum =", result);`,[
["function add(a, b) {","Make a function.","ফাংশন বানান।"],
["return a + b;","Send back sum.","যোগফল ফেরত।"],
["let result = add(4, 6);","Call and keep answer.","ডেকে উত্তর রাখুন।"]],"Sum = 10"),
L("js","arrays","Arrays","অ্যারে",`let marks = [80, 90, 70];
marks.push(85);
for (let m of marks) {
  console.log(m);
}`,[
["let marks = [80, 90, 70];","Array holds many values.","অ্যারেতে অনেক মান।"],
["marks.push(85);","Add at end.","শেষে যোগ।"],
["for (let m of marks) {","Visit each value.","প্রতিটি মান দেখুন।"]],"80\n90\n70\n85"),
L("js","strings","Strings","স্ট্রিং",`let name = "Sufian";
console.log(name.toUpperCase());
console.log(name.length);
console.log(name[0]);`,[
['let name = "Sufian";',"Store text.","লেখা রাখুন।"],
["name.toUpperCase()","Capital letters.","বড় হাতের।"],
["name.length","Count letters.","অক্ষর গুনুন।"],
["name[0]","First letter.","প্রথম অক্ষর।"]],"SUFIAN\n6\nS")
];

/* Expand explanations so EVERY non-empty code line is explained, in order. */
function explainLine(lang,raw){
  const t=raw.trim();
  const M=(en,bn)=>[raw,en,bn];
  if(t==="#include <stdio.h>")return M("Bring the input-output toolbox. printf and scanf live there.","ইনপুট-আউটপুটের টুলবক্স আনুন। printf ও scanf ওখানেই থাকে।");
  if(t==="#include <string.h>")return M("Bring string tools like strlen.","strlen-এর মতো স্ট্রিং টুল আনুন।");
  if(t==="#include <iostream>")return M("Bring input-output tools: cout and cin.","ইনপুট-আউটপুট টুল আনুন: cout ও cin।");
  if(t==="#include <vector>")return M("Bring vector, a growable list.","vector আনুন, বাড়তে পারা তালিকা।");
  if(t==="#include <string>")return M("Bring the string type for text.","লেখার জন্য string ধরন আনুন।");
  if(t==="using namespace std;")return M("Use short names like cout and cin, no std:: needed.","cout ও cin-এর মতো ছোট নাম ব্যবহার করুন, std:: লাগবে না।");
  if(t==="int main() {")return M("Every program starts running from main. { opens its body.","প্রতিটি প্রোগ্রাম main থেকে চলা শুরু করে। { এর ভিতরের অংশ খোলে।");
  if(t==="public class Main {")return M("Java code lives inside a class named Main.","Java কোড Main নামের ক্লাসের ভিতরে থাকে।");
  if(t.startsWith("public static void main"))return M("Program starts running from main.","প্রোগ্রাম main থেকে চলা শুরু করে।");
  if(t==="return 0;")return M("Tell the computer: finished, no error.","কম্পিউটারকে বলুন: শেষ, কোনো ভুল নেই।");
  if(t==="}"||t==="}}")return M("Close the block opened above.","উপরে খোলা ব্লকটি বন্ধ করুন।");
  if(t==="} else {")return M("Otherwise (condition false), run this part.","নাহলে (শর্ত মিথ্যা হলে) এই অংশ চলবে।");
  if(t.startsWith("printf("))return M("printf prints on the screen. %d/%f/%c/%s are placeholders for values.","printf স্ক্রিনে ছাপে। %d/%f/%c/%s মানের জন্য জায়গা।");
  if(t.startsWith("System.out.println"))return M("Print on the screen, then go to a new line. + joins text and values.","স্ক্রিনে ছেপে নতুন লাইনে যান। + লেখা ও মান জোড়ে।");
  if(t.startsWith("System.out.print"))return M("Print on the screen and stay on the same line.","স্ক্রিনে ছাপুন, একই লাইনে থাকুন।");
  if(t.startsWith("cout"))return M("cout prints. << chains values, endl means new line.","cout ছাপে। << দিয়ে মান জোড়া হয়, endl মানে নতুন লাইন।");
  if(t.startsWith("print("))return M("print shows the value on the screen.","print স্ক্রিনে মান দেখায়।");
  if(t.startsWith("console.log"))return M("console.log prints to the output below.","console.log নিচের আউটপুটে ছাপে।");
  if(/^(int|float|double|char|string|String|let|const|var)\b/.test(t)||/^[A-Za-z_]\w*\s*=/.test(t))
    return M("Make a box (variable) and store a value in it.","একটি বাক্স (ভ্যারিয়েবল) বানিয়ে তাতে মান রাখুন।");
  if(t.startsWith("for ")||t.startsWith("for("))return M("Loop: repeat the block for each value / count.","লুপ: প্রতিটি মান / গণনার জন্য ব্লকটি আবার চলবে।");
  if(t.startsWith("if ")||t.startsWith("if("))return M("Check the condition. True runs the first block.","শর্ত যাচাই করুন। সত্য হলে প্রথম ব্লক চলবে।");
  if(t==="else:")return M("Otherwise part, when the condition is false.","নাহলে অংশ, শর্ত মিথ্যা হলে।");
  return M("This line is part of the example above; read it with the lines around it.","এই লাইনটি উপরের উদাহরণের অংশ; আশেপাশের লাইনসহ পড়ুন।");
}
for(const x of LESSONS){
  const byText={}; x.lines.forEach(a=>{byText[a[0].trim()]=a});
  x.lines=x.code.split("\n").filter(l=>l.trim()).map(l=>byText[l.trim()]?[l,byText[l.trim()][1],byText[l.trim()][2]]:explainLine(x.lang,l));
}

const QUIZZES={
c:[
["Which line prints text in C?",["echo()","printf()","print()"],1,"printf() prints. · printf() ছাপে।"],
["Index of first array element?",["1","0","-1"],1,"Starts at 0. · ০ থেকে শুরু।"],
["scanf needs what before variable?",["&","*","#"],0,"& gives address. · & ঠিকানা দেয়।"]],
python:[
["Which prints in Python?",["printf()","echo","print()"],2,"print() · print() ছাপে।"],
["range(1,6) gives last number?",["6","5","4"],1,"Stops before 6. · ৬-এর আগে থামে।"],
["input() returns?",["number","text","list"],1,"Text; use int() for number. · লেখা; সংখ্যার জন্য int()।"]],
java:[
["Java program starts from?",["start()","main()","run()"],1,"main() · main() থেকে।"],
["Text type in Java?",["string","String","text"],1,"String, capital S. · বড় হাতের String।"],
["Input tool used in lesson?",["Scanner","Reader","Input"],0,"Scanner · Scanner।"]],
cpp:[
["Print in C++?",["cout","printf only","echo"],0,"cout · cout ছাপে।"],
["Read input in C++?",["cin >>","cout <<","scanf only"],0,"cin >> · cin >> পড়ে।"],
["Add to vector end?",["push_back()","append()","add()"],0,"push_back() · push_back()।"]],
js:[
["Print in JS here?",["console.log()","printf()","echo()"],0,"console.log() · console.log()।"],
["Never-changing variable?",["let","var","const"],2,"const · const।"],
["Add to array end?",["push()","append()","push_back()"],0,"push() · push()।"]]
};

/* ---------- App logic ---------- */
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function formatValue(x){
  if(typeof x==="string")return x;
  if(x===undefined)return "undefined";
  if(typeof x==="function")return "[function "+(x.name||"anonymous")+"]";
  try{const j=JSON.stringify(x);return j===undefined?String(x):j}
  catch(e){try{return String(x)}catch(_){return "[object]"}}
}
const RUNNER_SRC=`
const out=[];
const fmt=${formatValue.toString()};
const push=(...a)=>{if(out.length<200)out.push(a.map(fmt).join(" "))};
const fake={log:push,info:push,debug:push,warn:(...a)=>push("Warning:",...a),error:(...a)=>push("Error:",...a)};
self.onmessage=e=>{
  try{new Function("console",'"use strict";\\n'+e.data)(fake)}
  catch(err){out.push("Error: "+err.message)}
  setTimeout(()=>self.postMessage(out.join("\\n")||"(no output)"),120);
};`;
function runJS(code){ /* synchronous fallback, used in tests */
  const out=[];
  const push=(...a)=>out.push(a.map(formatValue).join(" "));
  const fake={log:push,info:push,debug:push,warn:(...a)=>push("Warning:",...a),error:(...a)=>push("Error:",...a)};
  try{new Function("console",'"use strict";\n'+code)(fake);return out.join("\n")||"(no output)"}
  catch(e){return "Error: "+e.message}
}
function runJSAsync(code){
  return new Promise(resolve=>{
    let worker;
    try{worker=new Worker(URL.createObjectURL(new Blob([RUNNER_SRC],{type:"text/javascript"})))}
    catch(e){resolve(runJS(code));return}
    const timer=setTimeout(()=>{worker.terminate();resolve("⏰ Stopped after 2 seconds. Your code may have an endless loop. · ২ সেকেন্ড পর থামানো হয়েছে। কোডে অন্তহীন লুপ থাকতে পারে।")},2000);
    worker.onmessage=e=>{clearTimeout(timer);worker.terminate();resolve(String(e.data).slice(0,20000))};
    worker.onerror=e=>{clearTimeout(timer);worker.terminate();resolve("Error: "+e.message)};
    worker.postMessage(code);
  });
}
const SYNONYMS={javascript:"js",js:"js","c++":"cpp",cpp:"cpp",python:"python",java:"java",c:"c",
 loop:"loops লুপ",variable:"variables ভ্যারিয়েবল",function:"functions ফাংশন",array:"arrays lists অ্যারে লিস্ট",
 string:"strings স্ট্রিং",condition:"conditions শর্ত",input:"io ইনপুট",output:"io আউটপুট"};
function searchLessons(q){
  q=q.trim().toLowerCase(); if(!q)return null;
  const extra=SYNONYMS[q]||"";
  if(["c","python","java","cpp","js"].includes(SYNONYMS[q])&&["c","python","java","cpp","js","javascript","c++"].includes(q))
    return LESSONS.filter(x=>x.lang===SYNONYMS[q]);
  return LESSONS.filter(x=>{
    const L0=LANGS.find(l=>l.id===x.lang);
    const hay=(x.t+" "+x.bn+" "+x.code+" "+x.id+" "+x.lang+" "+L0.name+" "+L0.tag+" "+L0.bn+" "+
      x.lines.map(a=>a[1]+" "+a[2]).join(" ")).toLowerCase();
    return hay.includes(q)||(extra&&extra.split(" ").some(w=>hay.includes(w.toLowerCase())));
  });
}
if(typeof module!=="undefined"&&module.exports){module.exports={LANGS,LESSONS,QUIZZES,runJS,esc,formatValue,searchLessons}}
if(typeof document!=="undefined"){
const $=s=>document.querySelector(s);
const store={
 get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
let lang="c",query="",view="list";
let done=store.get("codeshikha-done",{}); if(!done||typeof done!=="object")done={};
let quizBest=store.get("codeshikha-quiz",{}); if(!quizBest||typeof quizBest!=="object")quizBest={};
function applyTheme(light){document.body.classList.toggle("light",light);
 $("#themeBtn").textContent=light?"🌙":"☀️";
 $("#themeBtn").setAttribute("aria-pressed",light?"true":"false");
 const m=document.querySelector('meta[name="theme-color"]'); if(m)m.content=light?"#fff7f7":"#0a0a0a";}
applyTheme(store.get("codeshikha-theme","dark")==="light");
$("#themeBtn").onclick=()=>{const l=!document.body.classList.contains("light");applyTheme(l);store.set("codeshikha-theme",l?"light":"dark")};
function save(){store.set("codeshikha-done",done);store.set("codeshikha-quiz",quizBest)}
function validDone(){return LESSONS.filter(x=>done[x.lang+":"+x.id]).length}
function progress(){const total=LESSONS.length,n=validDone();
 $("#progressBar").style.width=(total?n/total*100:0)+"%";
 $("#progressBar").parentElement.setAttribute("aria-valuenow",String(n));
 $("#progressText").textContent=n+" / "+total+" lessons done · "+n+" / "+total+" পাঠ শেষ"}
function tabs(){$("#langTabs").innerHTML=LANGS.map(l=>`<button data-lang="${l.id}" aria-pressed="${l.id===lang}" class="${l.id===lang?"active":""}">${esc(l.name)}</button>`).join("");
 document.querySelectorAll("#langTabs button").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;query="";$("#search").value="";navigate("#/lang/"+lang)})}
function showList(scroll=true){
 view="list";$("#hero").hidden=false;$("#searchBox").hidden=false;$("#langTabs").hidden=false;
 $("#lessonView").hidden=true;$("#quizView").hidden=true;$("#lessonList").hidden=false;tabs();progress();
 const items=query.trim()?searchLessons(query):LESSONS.filter(x=>x.lang===lang);
 const L0=LANGS.find(l=>l.id===lang);
 let html=query.trim()?`<h2 tabindex="-1" id="viewTitle">Search results (${items.length})</h2>`:`<h2 tabindex="-1" id="viewTitle">${esc(L0.name)} — ${esc(L0.tag)}</h2><p class="bn">${esc(L0.bn)}</p>`;
 const last=store.get("codeshikha-last",null);
 if(!query.trim()&&last&&LESSONS.some(x=>x.lang===last.lang&&x.id===last.id)&&!done[last.lang+":"+last.id])
   html+=`<div class="row"><button class="ghost" id="resumeBtn">▶ Continue: ${esc(LESSONS.find(x=>x.lang===last.lang&&x.id===last.id).t)} (${esc(LANGS.find(l=>l.id===last.lang).name)})</button></div>`;
 if(!items.length)html+="<p>No lesson found. Try: loop, variable, printf, লুপ · কোনো পাঠ পাওয়া যায়নি।</p>";
 html+='<div class="grid">'+items.map(x=>`<button class="card" data-open="${x.lang}:${x.id}" aria-label="${esc(x.t)}, ${esc(LANGS.find(l=>l.id===x.lang).name)}"><span class="badge">${esc(LANGS.find(l=>l.id===x.lang).name)}</span> ${done[x.lang+":"+x.id]?'<span class="done">✓ Done</span>':""}<h3>${esc(x.t)}</h3><p>${esc(x.bn)}</p></button>`).join("")+"</div>";
 if(!query.trim())html+=`<div class="row"><button class="primary" id="quizBtn">📝 ${esc(L0.name)} Quiz ${quizBest[lang]!=null?"(best "+quizBest[lang]+"/"+QUIZZES[lang].length+")":""}</button>
 <button class="ghost" id="resetProgress">↺ Reset progress</button></div>`;
 $("#lessonList").innerHTML=html;
 document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>{const[a,c]=b.dataset.open.split(":");navigate("#/"+a+"/"+c)});
 const qb=$("#quizBtn");if(qb)qb.onclick=()=>navigate("#/quiz/"+lang);
 const rb=$("#resumeBtn");if(rb)rb.onclick=()=>navigate("#/"+last.lang+"/"+last.id);
 const rp=$("#resetProgress");if(rp)rp.onclick=()=>{if(confirm("Reset all lesson progress and quiz scores?")){done={};quizBest={};save();showList(false)}};
 if(scroll)window.scrollTo({top:0});
}
function openLesson(l,id){
 lang=l;const x=LESSONS.find(v=>v.lang===l&&v.id===id);if(!x){showList();return}
 view="lesson";$("#hero").hidden=true;$("#searchBox").hidden=true;$("#langTabs").hidden=true;store.set("codeshikha-last",{lang:l,id});
 $("#lessonList").hidden=true;$("#quizView").hidden=true;const v=$("#lessonView");v.hidden=false;tabs();progress();
 const isJS=l==="js";
 const same=LESSONS.filter(a=>a.lang===l),idx=same.indexOf(x);
 const prev=same[idx-1],next=same[idx+1];
 v.innerHTML=`<button class="back" id="backBtnL">← All lessons</button>
 <span class="badge">${esc(LANGS.find(a=>a.id===l).name)}</span>
 <h2 tabindex="-1" id="viewTitle">${esc(x.t)}</h2><p class="bn">${esc(x.bn)}</p>
 <h3>Example code · উদাহরণ কোড</h3><pre>${esc(x.code)}</pre>
 <div class="row"><button class="ghost" id="copyBtn">📋 Copy code</button></div>
 <h3>Line by line (${x.lines.length} lines) · লাইন ধরে ধরে</h3>
 <ol class="lines">${x.lines.map(a=>`<li><code>${esc(a[0])}</code><br>${esc(a[1])}<br><span class="bn">${esc(a[2])}</span></li>`).join("")}</ol>
 <h3>Try it yourself · নিজে চেষ্টা করুন</h3>
 <textarea id="editor" aria-label="Code editor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off">${esc(x.code)}</textarea>
 <div class="row"><button class="primary" id="runBtn">${isJS?"▶ Run code":"👁 Show expected output"}</button>
 <button class="ghost" id="resetBtn">↺ Reset</button></div>
 ${isJS?'<p class="small">Runs safely in a worker with a 2-second limit, so an endless loop cannot hang the app. · নিরাপদে চলে, ২ সেকেন্ডের সীমা আছে, অন্তহীন লুপে অ্যাপ আটকাবে না।</p>':'<p class="small">This language does not run inside the browser, so we honestly show the expected output for the original example. If you edit the code, predict the new output yourself first. · এই ভাষা ব্রাউজারে চলে না, তাই মূল উদাহরণের প্রত্যাশিত আউটপুট দেখাচ্ছি। কোড বদলালে নতুন আউটপুট আগে নিজে অনুমান করুন।</p>'}
 <h3>Output · আউটপুট</h3><div class="output" id="out" aria-live="polite">Press the button above. · উপরের বোতাম চাপুন।</div>
 <div class="row"><button class="primary" id="doneBtn">${done[l+":"+id]?"✓ Done — tap to undo":"✓ Mark as done"}</button></div>
 <div class="row navRow">
 ${prev?`<button class="ghost" id="prevBtn">← ${esc(prev.t)}</button>`:""}
 ${next?`<button class="ghost" id="nextBtn">${esc(next.t)} →</button>`:`<button class="primary" id="toQuizBtn">📝 Take the ${esc(LANGS.find(a=>a.id===l).name)} quiz</button>`}
 </div>`;
 $("#backBtnL").onclick=()=>navigate("#/lang/"+l);
 if(prev)$("#prevBtn").onclick=()=>navigate("#/"+l+"/"+prev.id);
 if(next)$("#nextBtn").onclick=()=>navigate("#/"+l+"/"+next.id);
 const tq=$("#toQuizBtn");if(tq)tq.onclick=()=>navigate("#/quiz/"+l);
 $("#copyBtn").onclick=async()=>{
   const btn=$("#copyBtn");let ok=false;
   try{await navigator.clipboard.writeText($("#editor").value);ok=true}
   catch(e){const ed=$("#editor");ed.focus();ed.select();try{ok=document.execCommand("copy")}catch(_){ok=false}}
   btn.textContent=ok?"✓ Copied!":"Copy failed — long-press the code";
   setTimeout(()=>{btn.textContent="📋 Copy code"},2000)};
 $("#editor").addEventListener("keydown",e=>{
   if(e.key==="Tab"){e.preventDefault();const ed=e.target,st=ed.selectionStart;
     ed.setRangeText("    ",st,ed.selectionEnd,"end")}});
 $("#resetBtn").onclick=()=>{$("#editor").value=x.code;$("#out").textContent="Reset done. · আবার মূল কোড বসানো হয়েছে।"};
 $("#runBtn").onclick=async()=>{
   const btn=$("#runBtn"),edited=$("#editor").value!==x.code;
   if(isJS){btn.disabled=true;btn.textContent="Running…";$("#out").textContent=await runJSAsync($("#editor").value);
     btn.disabled=false;btn.textContent="▶ Run code"}
   else{$("#out").textContent=(edited?"⚠ You edited the code. This is the expected output of the ORIGINAL example:\n":"")+x.out}};
 $("#doneBtn").onclick=()=>{const k=l+":"+id;done[k]=!done[k];if(!done[k])delete done[k];save();progress();
   $("#doneBtn").textContent=done[k]?"✓ Done — tap to undo":"✓ Mark as done"};
 window.scrollTo({top:0});
 const t=$("#viewTitle"); if(t)t.focus({preventScroll:true});
}
function openQuiz(l){
 lang=l;view="quiz";$("#hero").hidden=true;$("#searchBox").hidden=true;$("#langTabs").hidden=true;$("#lessonList").hidden=true;$("#lessonView").hidden=true;const v=$("#quizView");v.hidden=false;tabs();
 const qs=QUIZZES[l];
 v.innerHTML=`<button class="back" id="backBtnQ">← All lessons</button><h2 tabindex="-1" id="viewTitle">📝 ${esc(LANGS.find(a=>a.id===l).name)} Quiz</h2>
 <p class="small">Answer all ${qs.length} questions, then check. · সব প্রশ্নের উত্তর দিয়ে তারপর যাচাই করুন।</p>`+
 qs.map((q,i)=>`<div class="quizQ" id="qq${i}"><p><b>${i+1}. ${esc(q[0])}</b></p>${q[1].map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="small" id="why${i}" aria-live="polite"></p></div>`).join("")+
 `<div class="row"><button class="primary" id="checkBtn">Check answers</button><button class="ghost" id="retakeBtn">↺ Retake</button></div><div class="output" id="score" aria-live="polite"></div>`;
 $("#backBtnQ").onclick=()=>navigate("#/lang/"+l);
 $("#retakeBtn").onclick=()=>openQuiz(l);
 $("#checkBtn").onclick=()=>{
   const missing=qs.findIndex((q,i)=>!document.querySelector(`input[name=q${i}]:checked`));
   if(missing>=0){$("#score").textContent="Please answer question "+(missing+1)+" first. · আগে "+(missing+1)+" নম্বর প্রশ্নের উত্তর দিন।";
     document.querySelector(`input[name=q${missing}]`).focus();return}
   let s=0;qs.forEach((q,i)=>{const sel=document.querySelector(`input[name=q${i}]:checked`);
     const ok=+sel.value===q[2];if(ok)s++;
     $("#qq"+i).classList.toggle("right",ok);$("#qq"+i).classList.toggle("wrong",!ok);
     $("#why"+i).textContent=(ok?"✓ Correct. ":"✗ Not quite. ")+q[3]});
   if(quizBest[l]==null||s>quizBest[l])quizBest[l]=s;save();
   $("#score").textContent="Score: "+s+" / "+qs.length+(s===qs.length?" 🎉 Perfect!":" — try again, you can do it!")};
 window.scrollTo({top:0});
}
function route(){
 const h=location.hash.replace(/^#\/?/,"");
 const parts=h.split("/").filter(Boolean);
 if(parts[0]==="quiz"&&QUIZZES[parts[1]])openQuiz(parts[1]);
 else if(parts[0]==="lang"&&LANGS.some(l=>l.id===parts[1])){lang=parts[1];query="";$("#search").value="";showList()}
 else if(parts.length===2&&LESSONS.some(x=>x.lang===parts[0]&&x.id===parts[1]))openLesson(parts[0],parts[1]);
 else showList();
}
function navigate(hash){
 if(location.hash===hash)route();
 else location.hash=hash; /* hashchange -> route(); browser Back works */
}
window.addEventListener("hashchange",route);
let searchTimer=null;
$("#search").addEventListener("input",e=>{query=e.target.value;
 clearTimeout(searchTimer);searchTimer=setTimeout(()=>showList(false),120)});
$("#clearSearch").onclick=()=>{query="";$("#search").value="";showList(false);$("#search").focus()};
function netStatus(){const el=$("#netStatus");if(!el)return;
 el.textContent=navigator.onLine?"":"📴 Offline — lessons still work · অফলাইন, পাঠ চলবে";
 el.hidden=navigator.onLine}
window.addEventListener("online",netStatus);window.addEventListener("offline",netStatus);netStatus();
let deferred=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;$("#installBtn").hidden=false;$("#installHelp").hidden=true});
window.addEventListener("appinstalled",()=>{$("#installBtn").hidden=true;$("#installHelp").hidden=true});
$("#installBtn").onclick=async()=>{if(!deferred)return;deferred.prompt();await deferred.userChoice;deferred=null;$("#installBtn").hidden=true};
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}))}
route();
}
