package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Service.AttendanceService;
import com.example.demo.model.AttendanceEntity;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    public final AttendanceService service;

    public AttendanceController(AttendanceService service) {
        this.service = service;
    }

    // Add attendance
    @PostMapping
    public AttendanceEntity addAttendance(@RequestBody AttendanceEntity attendance) {
        return service.addAttendance(attendance);
    }

    // Get all attendance
    @GetMapping
    public List<AttendanceEntity> getAttendance() {
        return service.getAllAttendance();
    }

    // Get attendance by ID
    @GetMapping("/{id}")
    public AttendanceEntity getById(@PathVariable Long id) {
        return service.getAttendanceById(id);
    }

    // Update attendance
    @PutMapping("/{id}")
    public AttendanceEntity updateAttendance(@PathVariable Long id,
                                             @RequestBody AttendanceEntity attendance) {
        return service.updateAttendance(id, attendance);
    }

    // Delete attendance
    @DeleteMapping("/{id}")
    public String deleteAttendance(@PathVariable Long id) {
        try {
            service.deleteAttendance(id);
            return "Attendance Deleted Successfully";

        } catch (Exception e) {
            return "Error";
        }
    }
}