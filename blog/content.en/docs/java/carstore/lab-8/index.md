---
title: "Lab 8: Implementing image upload"
linkTitle: "Lab 8: Image upload"
slug: lab-8-image-upload
description: "This lab aims to present a basic way to implement image upload!"
date: 2023-05-31
weight: 8
translatedFrom: pt
draft: true
---

# Lab 8: Implementing image upload

{{< video-date >}}

{{< translated-from >}}

## Lab overview and objectives

This lab aims to present a basic way to implement image upload.

After completing this lab, you should be able to:

- Make http requests through an HTML form and capture the request data in a Servlet;
- Change a database table, creating a new column to store the image path;
- Change the DAO (Data Access Object), adding the new variable that carries the image path;
- Change the HTML form to capture the file / image when registering a car;

## This lab is also available as a video lesson on YouTube

{{< video id="XwzLNVX5yWE" title="Car Store #12 - Implementando upload de imagens com Apache Commons FileUpload - PARTE 1" >}}

{{< video id="pGGYm7UekpA" title="Car Store #13 - Implementando upload de imagens com Apache Commons FileUpload - PARTE 2" >}}

{{< video id="0gx1M4nFmG0" title="Car Store #14 - Implementando upload de imagens com Apache Commons FileUpload - PARTE 3" >}}

## Task 1: Changing the CAR table

To implement the *image upload* feature, we need to change the structure of the **CAR** table, adding a new column that stores the path where the image was saved.

1 - Run the application (**tomcat7:run**) and wait for the whole startup. When the startup finishes, with the application running, open the H2DB management console at: [http://localhost:8080/console](http://localhost:8080/console)

2 - Once in the **H2 DB** console, log in with the following information:

* **Driver Class:** org.h2.Driver
* **JDBC URL:** jdbc:h2:~/test
* **Username:** sa
* **Password:** sa

3 - After logging in, let's change the structure of the CAR table, adding a new column called **IMAGE** of type **VARCHAR** with a size of **255**. The size matters because, depending on the directory where the image is stored, the path may take many characters.

To do so, use the following **SQL** command:


```sql
ALTER TABLE CAR ADD IMAGE VARCHAR (255);
```


---

## Task 2: Changing the Car.java and CarDao.java classes

With the table structure ready to receive the image path, we also need to change the **Car.java** and **CarDao.java** classes, adding a new String variable that we will also call image.

1 - In IntelliJ, go to the model *package*, in the directory carstore/src/main/java/br.com.carstore.model, and open the **Car.java** class

2 - With the class open, let's add a new **private** **String** variable called **image**.

3 - After creating the **image** variable, we need to create its getter method (getImage()) and a new constructor that receives three parameters: id, name and image. This way, we can now create a Car instance passing the three parameters through the constructor.

The resulting code should look like the following:


```java
package br.com.carstore.model;

public class Car {

    private String id;
    private String name;
    private String image;

    public Car(String id, String name) {
        this.id = id;
        this.name = name;
    }

    public Car(String id, String name, String image) {
        this.id = id;
        this.name = name;
        this.image = image;
    }

    public String getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getImage() {
        return image;
    }

}

```


4 - Now let's refactor the **CarDao.java** class. To do so, in IntelliJ, go to the **dao** *package*, in the directory carstore/src/main/java/br.com.carstore.dao, and open the **CarDao.java** class

With the class open, let's refactor the **createCar()**, **findAllCars()** and **updateCar()** methods so that their operations include the new **IMAGE** field.

5 - Refactoring the **createCar()** method. The first step is to change our **SQL** String, because the command currently only handles an **INSERT** into 1 field, **NAME**. We need to change the command so it does the **INSERT** into 2 fields: **NAME** and **IMAGE**.

So let's change the SQL String:

**FROM**

```sql
INSERT INTO CAR (NAME) VALUES (?)
```


**TO**

```sql
INSERT INTO CAR (NAME, IMAGE) VALUES (?, ?)
```
Now our **SQL** String is ready to **INSERT** into the **NAME** and **IMAGE** columns.

Next, we need to set the second parameter we added to our SQL string in the preparedStatement. To do so, just add one more line:


```java
preparedStatement.setString(2, car.getImage())
```


The resulting code should look like the following:


```java
public void createCar(Car car) {

    String SQL = "INSERT INTO CAR (NAME, IMAGE) VALUES (?, ?)";

    try {

        Connection connection = ConnectionPoolConfig.getConnection();

        PreparedStatement preparedStatement = connection.prepareStatement(SQL);

        preparedStatement.setString(1, car.getName());
        preparedStatement.setString(2, car.getImage());
        preparedStatement.execute();

        System.out.println("success in insert car");

        connection.close();

    } catch (Exception e) {

        System.out.println("fail in database connection");

    }

}
```


With this, the refactoring of the **createCar()** method is done.

6 - Refactoring the **findAllCars()** method. Now that we have refactored the **createCar()** method and made sure the image path is being persisted in our database, it is time to make sure this information is returned by our queries. To do so, we need to refactor the **findAllCars()** method, adding the new **(IMAGE)** field.

The SQL String does not need to change in this case, because it already returns all the fields (select * ...). So we only need to add **getString("image")** when iterating over our **resultSet**. To do so, make the following change:


```java
// add this line inside the while block
String image = resultSet.getString("image");

// Pass the image parameter when creating a new Car instance
Car car = new Car(carId, carName, image);

```


The resulting code should look like the following:

```java

public List<Car> findAllCars(){

    // code above omitted ...

    while(resultSet.next()){

        String carId=resultSet.getString("id");
        String carName=resultSet.getString("name");
        String image=resultSet.getString("image");

        Car car=new Car(carId,carName,image);

        cars.add(car);

    }

    // code below omitted ...

}
```


The rest of the code was omitted for readability.

With this, the refactoring of the **findAllCars()** method is done.

7 - Refactoring the **updateCar()** method. Now that we have refactored the **findAllCars()** method and made sure the image path is being returned from our database, it is time to make sure this information is updated correctly. To do so, we need to refactor the **updateCar()** method, adding the new **(IMAGE)** field.

This refactoring is similar to the one in the **createCar()** method. We need to change the SQL String and set the parameters (setString) correctly in the preparedStatement.

So let's change the SQL String:

**FROM**

```sql
UPDATE CAR SET NAME = ? WHERE ID = ?
```


**TO**

```sql
UPDATE CAR SET NAME = ?, IMAGE = ? WHERE ID = ?
```
Now our **SQL** String is ready to **UPDATE** the **NAME** and **IMAGE** columns for the given ID.

NOTE: Pay attention to the next step: the ID index changes from 2 to 3, because the image is now the second parameter and the ID becomes the third.

Add the following code and change the ID index to 3:


```java
preparedStatement.setString(2, car.getImage());
preparedStatement.setString(3, car.getId());
```


The resulting code should look like the following:


```java
public void updateCar(Car car) {

    String SQL = "UPDATE CAR SET NAME = ?, IMAGE = ? WHERE ID = ?";

    try {

        Connection connection = ConnectionPoolConfig.getConnection();

        PreparedStatement preparedStatement = connection.prepareStatement(SQL);

        preparedStatement.setString(1, car.getName());
        preparedStatement.setString(2, car.getImage());
        preparedStatement.setString(3, car.getId());
        preparedStatement.execute();

        System.out.println("success in update car");

        connection.close();

    } catch (Exception e) {

        System.out.println("fail in database connection");
        System.out.println("Error: " + e.getMessage());

    }

}
```
With this, the refactoring of the **updateCar()** method is done.

8 - Save all changes **(CTRL + S)** and review everything you have done so far!

## Task 3: Adding the Apache Commons File Upload library

Now that the CarDao class has been refactored and is ready to receive the file path and persist it in the database, we need to add two new dependencies to our project to help with uploading the file through an http request.

The [Commons FileUpload](https://commons.apache.org/proper/commons-fileupload/) library makes it easy to add robust, high-performance file upload capabilities to your servlets and web applications.

1 - Adding the dependencies

In IntelliJ IDEA, open the project configuration file called "pom.xml" (usually located in the project root).

Find the `<dependencies>` section and add the following dependencies:


```xml
<dependency>
    <groupId>commons-fileupload</groupId>
    <artifactId>commons-fileupload</artifactId>
    <version>1.5</version>
</dependency>

<dependency>
    <groupId>commons-io</groupId>
    <artifactId>commons-io</artifactId>
    <version>2.12.0</version>
</dependency>
```


NOTE: No code should be removed in this step. Just add the new dependency to the *pom.xml*.

2 - Save all changes **(CTRL + S)**

After you save the changes, IntelliJ IDEA should automatically sync the configuration file changes and download the **commons-fileupload** and **commons-io** libraries.

## Task 4: Changing the CreateCarServlet servlet and implementing the uploadImage() method

After adding the dependency to our project, we can move on with the implementation. Three new methods will be created now: **uploadImage()**, **checkFieldType()** and **processUploadedFile()**. Each of these methods has a well-defined responsibility, which we will cover below.

1 - Let's open our CreateCarServlet class and refactor it. To do so, in IntelliJ, go to the **servlet** *package*, in the directory carstore/src/main/java/br.com.carstore.servlet, and open the **CreateCarServlet.java** class.

With the class open, let's create the **uploadImage** method, which receives an HttpServletRequest instance as a parameter and returns a Map of String. This method goes through the whole list of parameters we receive from the HTML form and calls the **checkFieldType** method, which checks whether the content received from the HTML form is a file (**File**) or just plain text (FormField). If it is plain text, we take the field name and value and add them to the parameters map. If it is a file, the third method, **processUploadedFile**, is called to upload the file and store it in the specified directory.

The resulting code should look like the following:


```java
private Map<String, String> uploadImage(HttpServletRequest httpServletRequest) {

    Map<String, String> requestParameters = new HashMap<>();

    if (isMultipartContent(httpServletRequest)) {

        try {

            DiskFileItemFactory diskFileItemFactory = new DiskFileItemFactory();

            List<FileItem> fileItems = new ServletFileUpload(diskFileItemFactory).parseRequest(httpServletRequest);

            for (FileItem fileItem : fileItems) {

                checkFieldType(fileItem, requestParameters);

            }

        } catch (Exception ex) {

            requestParameters.put("image", "img/default-car.jpg");

        }

    }

    return requestParameters;

}

```


2 - Creating the **checkFieldType** method. This method's implementation is a conditional check that verifies whether the field is of type file. If not, we just take the field value and add it to the parameters map. If it is a file and the user actually chose one (size greater than zero), the **processUploadedFile** method is called.

The resulting code should look like the following:


```java

private void checkFieldType(FileItem item, Map requestParameters) throws Exception {

    if (item.isFormField()) {

        requestParameters.put(item.getFieldName(), item.getString());

    } else if (item.getSize() > 0) {

        String fileName = processUploadedFile(item);
        requestParameters.put("image", "img/".concat(fileName));

    }

}

```


3 - Creating the **processUploadedFile()** method. This method receives as a parameter a FileItem object that contains a field of type file. With it, we build the file name from a *timestamp*, remove any blank spaces from the file name and finally save the file in a folder called IMG on our server.

The resulting code should look like the following:


```java

private String processUploadedFile(FileItem fileItem) throws Exception {
    Long currentTime = new Date().getTime();
    String fileName = currentTime.toString().concat("-").concat(fileItem.getName().replace(" ", ""));
    String filePath = this.getServletContext().getRealPath("img").concat(File.separator).concat(fileName);
    fileItem.write(new File(filePath));
    return fileName;
}

```


**IMPORTANT**: The **processUploadedFile()** method saves the images in a folder called **img**, which must exist. In IntelliJ, right-click the *webapp* folder (carstore/src/main/webapp), choose *New / Directory* and create the **img** folder. Also put an image called **default-car.jpg** in this folder: it will be used whenever an upload error occurs. Without the *img* folder, the upload fails and the error does not show up anywhere.

4 - Now that the whole upload implementation is done, we need to refactor the **doPost** method to take the parameters from the Map returned by the uploadImage method instead of the HttpServletRequest. Notice that the create-or-update logic we built in lab 5 (checking whether the ID is blank) is still there.

The resulting code should look like the following:


```java
    @Override
protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws IOException {

    Map<String, String> parameters = uploadImage(req);

    String carId = parameters.get("id");
    String carName = parameters.get("car-name");
    String carImagePath = parameters.get("image");

    CarDao carDao = new CarDao();
    Car car = new Car(carId, carName, carImagePath);

    if (carId == null || carId.isBlank()) {

        carDao.createCar(car);

    } else {

        carDao.updateCar(car);

    }

    resp.sendRedirect("/find-all-cars");

}
```


NOTE: For the **CreateCarServlet** class to compile, it needs the following imports (in IntelliJ, use the **ALT + ENTER** shortcut):


```java
import org.apache.commons.fileupload.FileItem;
import org.apache.commons.fileupload.disk.DiskFileItemFactory;
import org.apache.commons.fileupload.servlet.ServletFileUpload;

import java.io.File;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static org.apache.commons.fileupload.servlet.ServletFileUpload.isMultipartContent;
```


5 - Save all changes **(CTRL + S)** and review everything you have done so far!

## Task 5: Changing the index.jsp page

Now we need to change our index.jsp form, adding a new input of type file. This **input** lets the system user visually select a file to upload.

1 - Find the **index.jsp** form. To do so, in IntelliJ, go to the **webapp** folder, in the directory carstore/src/main/webapp, and open the index.jsp file.

2 - With the file open, let's add a new *input* field of type *file* to our form:


```html
<label for="image">Choose file</label>
<input type="file" name="image" id="image">
```
Next, we need to add the **enctype="multipart/form-data"** property to our form:

```html
<form action="/create-car" method="post" enctype="multipart/form-data">
```


NOTE: Keep the *value="${param.name}"* fields and the ID *hidden input* we created in lab 5. Without them, the update feature stops working.

The resulting code should look like the following:


```html
<html>
<body>
<h2>Create Car</h2>

<form action="/create-car" method="post" enctype="multipart/form-data">

    <div>
        <label for="car-name" >Car Name</label>
        <input type="text" name="car-name" id="car-name" value="${param.name}">
        <input type="hidden" id="id" name="id" value="${param.id}">
    </div>
    <div>
        <label for="image">Choose file</label>
        <input type="file" name="image" id="image">
    </div>

    <button type="submit">Save</button>

</form>

</body>
</html>
```


3 - Save all changes **(CTRL + S)** and review everything you have done so far!

## Task 6: Changing the dashboard.jsp page (WIP)

Congratulations! :+1:

You implemented the image upload feature. Now, when registering a car, the user can choose an image to save together with the car's data.
