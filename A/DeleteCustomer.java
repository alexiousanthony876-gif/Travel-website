package travel_and_Tourism_Organisation_System;

import java.awt.*;
import javax.swing.*;
import javax.swing.border.EmptyBorder;
import java.sql.*;
import java.awt.event.*;

public class DeleteCustomer extends JFrame implements ActionListener {

    private JLabel l1, l2, l3, l4, l5, l6, l7, l9;
    private JButton deleteBtn, backBtn;
    private String username;

    // Premium Color Palette
    Color primaryDark = new Color(15, 23, 42); // Midnight Blue
    Color mainBg = new Color(245, 247, 250); // Off-white
    Color accentRed = new Color(220, 38, 38); // Modern Red
    Color textDark = new Color(33, 43, 54); // Dark Slate
    Color textLight = new Color(100, 116, 139); // Slate 500

    public DeleteCustomer(String username) {
        this.username = username;
        setExtendedState(JFrame.MAXIMIZED_BOTH); // Full Screen
        setTitle("Delete Profile | Travel Wizard");
        setLayout(new BorderLayout());
        getContentPane().setBackground(mainBg);

        // --- Header ---
        JPanel header = new JPanel();
        header.setBackground(primaryDark);
        header.setPreferredSize(new Dimension(1920, 80));
        header.setLayout(null);
        add(header, BorderLayout.NORTH);

        JLabel title = new JLabel("DELETE ACCOUNT & PROFILE");
        title.setFont(new Font("Segoe UI", Font.BOLD, 24));
        title.setForeground(Color.WHITE);
        title.setBounds(50, 20, 500, 40);
        header.add(title);

        backBtn = new JButton("<-- Back to Dashboard");
        backBtn.setFont(new Font("Segoe UI", Font.BOLD, 14));
        backBtn.setForeground(Color.WHITE);
        backBtn.setContentAreaFilled(false);
        backBtn.setBorder(null);
        backBtn.setCursor(new Cursor(Cursor.HAND_CURSOR));
        backBtn.setBounds(1100, 25, 200, 30);
        backBtn.addActionListener(this);
        header.add(backBtn);

        // --- Main Content Area ---
        JPanel mainContainer = new JPanel(null);
        mainContainer.setBackground(mainBg);
        mainContainer.setPreferredSize(new Dimension(1300, 850));

        JScrollPane scrollPane = new JScrollPane(mainContainer);
        scrollPane.setBorder(null);
        add(scrollPane, BorderLayout.CENTER);

        // Info Card (Left)
        JPanel infoCard = new JPanel(null);
        infoCard.setBackground(Color.WHITE);
        infoCard.setBounds(80, 40, 600, 650);
        infoCard.setBorder(BorderFactory.createLineBorder(new Color(226, 232, 240), 1));
        mainContainer.add(infoCard);

        JLabel cardHeader = new JLabel("Review Personal Details");
        cardHeader.setFont(new Font("Segoe UI", Font.BOLD, 28));
        cardHeader.setForeground(primaryDark);
        cardHeader.setBounds(40, 20, 400, 40);
        infoCard.add(cardHeader);

        JLabel warningText = new JLabel("Warning: This action is permanent and cannot be undone.");
        warningText.setFont(new Font("Segoe UI", Font.ITALIC, 14));
        warningText.setForeground(accentRed);
        warningText.setBounds(40, 65, 520, 20);
        infoCard.add(warningText);

        int lblX = 40, valX = 260, y = 120, step = 45;

        // Labels and Values
        addLabel(infoCard, "Username", lblX, y);
        l1 = addValueLabel(infoCard, valX, y);
        l1.setText(username);

        y += step;
        addLabel(infoCard, "Identification No.", lblX, y);
        l3 = addValueLabel(infoCard, valX, y);

        y += step;
        addLabel(infoCard, "ID Type", lblX, y);
        l2 = addValueLabel(infoCard, valX, y);

        y += step;
        addLabel(infoCard, "Full Name", lblX, y);
        l4 = addValueLabel(infoCard, valX, y);

        y += step;
        addLabel(infoCard, "Gender", lblX, y);
        l5 = addValueLabel(infoCard, valX, y);

        y += step;
        addLabel(infoCard, "Country", lblX, y);
        l6 = addValueLabel(infoCard, valX, y);

        y += step;
        addLabel(infoCard, "Address", lblX, y);
        l7 = addValueLabel(infoCard, valX, y);

        y += step;
        addLabel(infoCard, "Email", lblX, y);
        l9 = addValueLabel(infoCard, valX, y);

        y += step + 30;
        deleteBtn = new JButton("DELETE ALL MY DATA");
        deleteBtn.setBounds(40, y, 520, 50);
        deleteBtn.setBackground(accentRed);
        deleteBtn.setForeground(Color.WHITE);
        deleteBtn.setFont(new Font("Segoe UI", Font.BOLD, 18));
        deleteBtn.setFocusPainted(false);
        deleteBtn.setBorder(null);
        deleteBtn.setCursor(new Cursor(Cursor.HAND_CURSOR));
        deleteBtn.addActionListener(this);
        infoCard.add(deleteBtn);

        // Right Decoration
        JPanel rightDecor = new JPanel(null);
        rightDecor.setBackground(new Color(15, 23, 42));
        rightDecor.setBounds(720, 40, 550, 650);
        mainContainer.add(rightDecor);

        ImageIcon i1 = new ImageIcon(ClassLoader.getSystemResource("travel_and_Tourism_Organisation_System/icons/delete.png"));
        try {
            Image i2 = i1.getImage().getScaledInstance(350, 350, Image.SCALE_SMOOTH);
            JLabel decorImg = new JLabel(new ImageIcon(i2));
            decorImg.setBounds(100, 100, 350, 350);
            rightDecor.add(decorImg);
        } catch (Exception e) {}

        fetchData();
        setVisible(true);
    }

    private void addLabel(JPanel p, String text, int x, int y) {
        JLabel l = new JLabel(text);
        l.setFont(new Font("Segoe UI", Font.BOLD, 14));
        l.setForeground(textLight);
        l.setBounds(x, y, 200, 25);
        p.add(l);
    }

    private JLabel addValueLabel(JPanel p, int x, int y) {
        JLabel l = new JLabel("---");
        l.setFont(new Font("Segoe UI Semibold", Font.PLAIN, 16));
        l.setForeground(textDark);
        l.setBounds(x, y, 300, 25);
        p.add(l);
        return l;
    }

    private void fetchData() {
        try {
            new Conn();
            String query = "select * from customer where username = '" + username + "'";
            ResultSet rs = Conn.s.executeQuery(query);
            if (rs.next()) {
                l3.setText(rs.getString("number"));
                l2.setText(rs.getString("id"));
                l4.setText(rs.getString("name"));
                l5.setText(rs.getString("gender"));
                l6.setText(rs.getString("country"));
                l7.setText(rs.getString("address"));
                l9.setText(rs.getString("email"));
            }
            rs.close();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void actionPerformed(ActionEvent ae) {
        if (ae.getSource() == backBtn) {
            setVisible(false);
        } else if (ae.getSource() == deleteBtn) {
            int confirm = JOptionPane.showConfirmDialog(null, 
                "Are you absolutely sure you want to delete your entire account and profile data?", 
                "Confirm Deletion", JOptionPane.YES_NO_OPTION, JOptionPane.WARNING_MESSAGE);
            
            if (confirm == JOptionPane.YES_OPTION) {
                try {
                    new Conn();
                    // Delete from all tables
                    Conn.s.executeUpdate("delete from customer where username = '" + username + "'");
                    Conn.s.executeUpdate("delete from account where username = '" + username + "'");
                    Conn.s.executeUpdate("delete from bookpackage where username = '" + username + "'");
                    Conn.s.executeUpdate("delete from bookhotel where username = '" + username + "'");
                    Conn.s.executeUpdate("delete from booktransport where username = '" + username + "'");

                    JOptionPane.showMessageDialog(null, "Your data has been permanently deleted.");
                    System.exit(0); // Exit and logout
                } catch (Exception e) {
                    JOptionPane.showMessageDialog(null, "Error during deletion: " + e.getMessage());
                }
            }
        }
    }

    public static void main(String[] args) {
        new DeleteCustomer("alex");
    }
}