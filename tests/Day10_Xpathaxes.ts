
/*
Xapth axes(relation):
==========

1)if you dont have any unique identifiers to identify an element
2)Dom is dynamic
3)need to locate elements based on other elements


Syntax:

//currentnode/axesmethod::filtering(destinationnode)

//currentnode/axesmethod::tagname[index]
//currentnode/axesmethod::directxpath


1)child =>  to get all children of a current node

//section[@id="role-locators"]/child::div
//section[@id="role-locators"]/child::p

2)Parent => it will parent of the current node
//label[text()='Email Address:']/parent::*


3)ancestor => it will retrun parent+next levels of heirarchy
//label[text()='Email Address:']/ancestor::*
//label[text()='Email Address:']/ancestor::div[@class="post-outer"]

4)descendant: it will return all the children 
            it will return all elements in the section 

//*[@id="label-locators"]/descendant::input[3]
//*[@id="label-locators"]/descendant::input[@aria-labelledby="age-label"]


5)preceding => to move above your element 
//*[@id="label-locators"]/descendant::input[@aria-labelledby="age-label"]/preceding::h3[1]

6)following => below from your element
//button[text()='Primary Action']/following::a[contains(@href,'testautomationpractice') and @class="home-link"]

7)preceding-sibling => selects all siblings before your current node
//td[text()='500']/preceding-sibling::td[2]

8)following-sibling : it will get all siblings after your current node
//table[@id="productTable"]/tbody//td[text()='Wireless Earbuds']/following-sibling::td[1]

//td[text()='Laptop']/following::input[1]




1) following or preceding with index technique 

(//span[text()='iPhone 17 Pro Max 256 GB: 17.42 cm (6.9″) Display with Promotion, A19 Pro Chip, Best Battery Life in Any iPhone Ever, Pro Fusion Camera System, Center Stage Front Camera; Silver']/following::span[@class="a-price-whole"])[1]

2)ancestor - descendant technique
//span[text()='iPhone 17 Pro Max 256 GB: 17.42 cm (6.9″) Display with Promotion, A19 Pro Chip, Best Battery Life in Any iPhone Ever, Pro Fusion Camera System, Center Stage Front Camera; Silver']/ancestor::div[@class="puisg-col-inner"]/descendant::span[@class="a-price-whole"]


//span[text()='"+phonename+"']



*/