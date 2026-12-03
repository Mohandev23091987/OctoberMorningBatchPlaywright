/*
xpath:
=====

its a xml path to identify element in a webpage 

1)Absolute xpath =>
/html/body/div[3]/div[2]/div[2]/div[2]/div[2]/div[2]/div[2]/div[1]/div[4]/div/div/div[1]/div[1]/div/div/div/div[1]/div[1]/div[2]/section[1]/div/div[2]/input


2)Relative xpath:
================
//tag[@attribute='attributevalue']
//input[@id="username"]

Different syntaxes for relative xpath:
-====================================
1)//tagname[@attribute='attributevalue']
//input[@id="username"]
//input[@name="email"]


2)mutliple attributes - //input[@name="email"][@id="email"]

3) //tagname[@a='val1' or @a2='val2']
//input[@name="email" or @id='xyz']

4) //tagname[@a='val1' and @a2='val2']
//input[@name="email" and @id='email']

<button id='123' class='form'>login</button>

5) //tagname[text()='webelementtext']
//label[text()='Email Address:']

6)contains => attribute level or text level

<button id='studentnameid is 123' class='form'>login butto is used to login</button>

//tag[contains(@attribute,'value')]
//tag[contains(text(),'value')]

//button[contains(@id,'123')]
//button[contains(text(),'login')]

7) starts-with()

//tag[starts-with(@attribute,'value')]
//input[starts-with(@id,'name')]

//indexing 

<a>
<a>
<a>
(//a)[2]


frist element
============

(//input[starts-with(@id,'name')])[1]

Lastmethod

(//input[starts-with(@id,'name')])[last()]

//position() =5

(//input[starts-with(@id,'name')])[5]
(//input[starts-with(@id,'name')])[position()=5]

(//a[@data-csa-c-type="link" and @class="nav-a  "])[position()>2]

(//a[@data-csa-c-type="link" and @class="nav-a  "])[position() mod 2 =0]


//normalize-space

<a id='                    

123'>

//a[contains(@id,'123')]

//a[normalize-space(@id)='123']
// !=

numerical values
//>
//<
//<=

<a price=200>
<a price=500>
<a price=1000>

//a[@price>300]

/ => immediate child

// => descedants

.  => current node 

.. => immediate parent


// xpath axes

axes => realation

child 
parent 

ancestor 
descendant 

following 
preceding 

following-sibling
preceding-sibling

current/axesmethod::destinationnode
















*/
