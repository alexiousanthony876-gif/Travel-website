package travel_and_Tourism_Organisation_System;

import java.sql.*;

public class DBInspector {
    public static void main(String[] args) {
        try {
            Class.forName("com.mysql.cj.jdbc.Driver");
            Connection c = DriverManager.getConnection("jdbc:mysql://localhost:3306/tms", "root", "jayesh0311");
            Statement s = c.createStatement();
            
            System.out.println("Checking 'customer' table for 'jadoo'...");
            ResultSet rs = s.executeQuery("SELECT * FROM customer WHERE username = 'jadoo'");
            while (rs.next()) {
                System.out.println("User: " + rs.getString("username") + 
                                   " | ID: " + rs.getString("id") + 
                                   " | Num: " + rs.getString("number") + 
                                   " | Name: " + rs.getString("name") + 
                                   " | Gender: " + rs.getString("gender") + 
                                   " | Country: " + rs.getString("country"));
            }
            rs.close();
            c.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
