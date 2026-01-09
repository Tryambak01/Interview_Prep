# str = "hello"
# print(str[1:4])
# print(str[:-1])
# print(str.upper())             #converts to upper case. 

# text = """Line1
# Line2
# Line3"""

# Lists are mutable in python i.e you can access any one element and change its value.
# arr=[1,2,3]
# arr.append(4)
# arr.remove(1)
# arr2 = arr[1:3]
# arr2[1] = 5
# print(arr)
# print(arr2)

# Tuples are immutable in python i.e you can access any one element but cannot change its value.
# arr=(1,2,3)
# arr2 = arr[1:3]
# # arr2[1] = 5    #will throw an error
# print(arr)
# print(arr2)

# x=2
# if x > 10:
#     print("large")
# elif x > 5:
#     print("medium")
# else:
#     print("small")

#Dictionaries in Python
# user = {
#     "name": "Bob",
#     "age": 25
# }

# print(user["name"])
# user["age"] = 30
# user["city"] = "New York"
# print(user)

# def foo(x):
#     x = x + [100]
# lst = []
# foo(lst)
# print(lst)

# x = 10  # Global
# print(x)

# def outer():
#     # x = 5  # Enclosing
#     print(x)
    
#     def inner():
#         x = 3  # Local
#         print(x)        

#     inner()

# x=8
# print(x)
# outer()

# x = 12

# def outer():
#     x = 10

#     def inner():
#         # nonlocal x
#         # x = x + 1   # ❌ ERROR
#         print(x)

#     print(x)
#     inner()

# outer()

# def add_item(item, lst=[]):
#     lst.append(item)
#     return lst

# lst1 = add_item(1)  # [1]
# print(lst1)
# lst2 = add_item(2)  # [1, 2] ❌
# print(lst2)

# nums = [1,2,3,4]

# it = iter(nums)
# print(next(it))

# TWO SUM 
# s = {3,4,(1,2)}
# s.add((2,3))
# print(s)

# s = {
#     "a" : 1,
#     2 : "india",
#     "city" : "Bangalore"
# }

# arr = [1,2,3]
# arr.remove(2)
# print(arr)

# tup = [[4,7], [1,4]]
# tup.sort(key= lambda x:x[0])
# print(tup)

# a = 80
# del a
# print(a)

# a = [1, 2, 3]
# b = a

# del a
# print(b)   # [1, 2, 3]
# print(a)   # Name error

#Bubble Sort
# array = [64, 34, 25, 12, 22, 11, 90, 5]

# n = len(array)

# for i in range(n):
#     swap = False
#     for j in range (0,n-i-1):
#         if (array[j] > array[j+1]):
#             temp = array[j+1]
#             array[j+1] = array[j]
#             array[j] = temp
#             swap = True
#     if not swap:
#         break
# print(array)

# a = 5/2
# b = 5//2
# print(a)
# print(f"{b} I am B")

# arr = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]

# a = 0
# b = 1

# n = 8

# for i in range(n):
#     print(a)
#     next = a+b
#     a = b
#     b = next

# string = "Hello i am Tryambak"

# def reverseString(string : str):
#     return string[::-1]
    
# answer = reverseString(string)
# print(answer)

# string = "Hello i am Tryambak"
# words = []
# word = ""

# for i in string:
#     if i == " ":
#         words.append(word)
#         word = ""
#     else:
#         word += i
        
# words.append(word)
    
# for i in range(len(words) - 1, -1, -1):
#     print(words[i], end=" ")

# string = "Tryambak"

# def countVowels(string : str):
#     count = 0
#     for ch in string:
#         if ch in 'aeiouAEIOU':
#             count += 1
#     return count
    
# answer = countVowels(string)
# print(answer)

# users = [{
#     "name" : "Tryambak",
#     "age" : 22,
#     "city" : "Bangalore",
# }, {
#     "name" : "Adarsh",  
#     "age" : 21,
#     "city" : "Bangalore",
# }, {
#     "name" : "Adil",  
#     "age" : 21,
#     "city" : "Mumbai",
# }]

# grouped_by_city = {}

# for user in users:
#     user_without_city = {k:v for k,v in user.items() if k!="city"}
    
#     city = user["city"]
    
#     if city not in grouped_by_city:
#         grouped_by_city[city] = []
        
#     grouped_by_city[city].append(user_without_city)

# print(grouped_by_city)

#1
# def func(x, arr=[]):
#     arr.append(x)
#     return arr

# print(func(1))
# print(func(2))
# print(func(3))

#2
# a = {1,2}
# b = a

# a |= {3}
# print(a, b)

#3
# a = "hello"
# b = "hello"

# print(a is b)
# print(a == b)

#4
# a = "hello world"
# b = "hello" + " " + "world"

# print(a is b)

#5 Integer caching
# a = 256
# b = 256
# c = int("1000")
# d = int("1000")

# print(a is b)
# print(c is d)

#6
# for i in range(5):
#     print(i)

# print(i)

#7
# funcs = []

# for i in range(3):
#     funcs.append(lambda: i)

# print(funcs)
# for f in funcs:
#     print(f())

#8 For strings, and for Integers -5 to 256 "a is b" returns as "true", but for other data types it returns false
# a = [1, 2, 3]
# b = [1, 2, 3]

# print(a == b) #True
# print(a is b) #False

#9
# funcs = []

# for i in range(3):
#     funcs.append(lambda i=i: i)

# print(funcs)
# for f in funcs:
#     print(f())

# Here s = {1: "int"} is set initially, later when d[True] is updated, the value of d[1] is updated to "bool", True is treated as 1, because True is hashed to 1 internally. 
# d = {}
# d[1] = "int"
# d[True] = "bool"

# print(d)

#only print s = {1}
# s = set()
# s.add(1)
# s.add(True)
# s.add(1.0)

# print(s)

# x = None

# print(x == None)
# print(x is None)

# Here, foo() runs when x = foo() is called hence Hello is printed, BUT foo() does not return any value, hence the value of x is stored as "None".
# def foo():
#     print("Hello")

# x = foo()
# print(x)

# if []:
#     print("Yes")
# else:
#     print("No")


#if 'b = a' was written then both a and b would be pointing to [1,2,3] but since a[:] is used then both a and b will point to different objects.
# HENCE, the way to actually COPY a list would be a[:]
# a = [1, 2, 3]
# b = a[:]

# b.append(4)
# print(a, b)

# Shallow Copy, nested object i.e nested list is same for both a and b. 
# a = [[1, 2]]
# b = a[:]

# b[0].append(3)
# b.append(4)
# a.append(5)
# a[0].append(6)
# print(a, b)

# a = [[0]] * 3
# print(a)
# a[0][0] = 1
# a[1][0] = 2

# print(a)

# x = 10
# def foo():
#     global x
#     print(x)
#     x = 20

# foo()

# try:
#     x = 10/0
# except Exception as e:
#     print("Error", e)
    
# print(return_value)

# from chai import tea

# print("hi")

# def foo():
#     print("foo")

# foo()
# tea("hello")

# class Person:
#     def __init__(self, name, fav_color):
#         self.name = name
#         self.fav_color = fav_color
    
#     def greet(self):
#         print(f"Hello, my name is {self.name}")

# p = Person("Adarsh", "Blue")
# p.greet()

# import numpy as np

# arr = np.array([1,2,3,4])
# slice = arr[1:3]

# slice[0] = 100
# print(arr)

# import threading
# import time

# def task(name):
#     print(f"Start {name}")
#     time.sleep(2)
#     print(f"End {name}")

# t1 = threading.Thread(target=task, args=("Task 1",))

# t1.start()
# t1.join()

# print("Main thread")

# from multiprocessing import Process
# import time

# def task(name):
#     print(f"Start {name}")
#     time.sleep(2)
#     print(f"End {name}")
    
# p1 = Process(target=task, args=("A",))
# p2 = Process(target=task, args=("B",))

# p1.start()
# p2.start()

# p1.join()
# p2.join()

# def counter():
#     counter = 0
#     def inc():
#         nonlocal counter
#         counter += 1
#         return counter
#     return inc

# c = counter()
# print(c())
# print(c())

# def sprinkles(color):
#     def decorator(func):
#         def wrapper():
#             print("Added Sprinkles")
#             func()
#             print("Color is " + color)
#         return wrapper
#     return decorator

# @sprinkles("red")
# def iceCream():
#     print("Vanilla Ice-cream")
    
# iceCream()

# def sprinkles(color):
#     def decorator(func):
#         def wrapper(*args, **kwargs):
#             print("Sprinkles added")
#             result = func(*args, **kwargs)   # forward arguments
#             print(f"Color {color}")
#             return result
#         return wrapper
#     return decorator

# @sprinkles("red")
# def iceCream(flavour, scoops):
#     print(f"{flavour} Ice-cream, Scoops {scoops}")
    
# iceCream(flavour="vanilla", scoops=2)

# class User:
#     def __init__(self, name):
#         self.name = name

#     def __str__(self):
#         return f"User: {self.name}"


# user = User("Adarsh")
# print(user)

# li = [1,2,3,4]

# print(2 in li)

# lit = [1,2,2,4,3,4,5,6,7,8]

# lit.remove(2)

# print(lit)