package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Repository.AttendanceRepository;
import com.example.demo.model.AttendanceEntity;

@Component
public class AttendanceDAO {

    private final AttendanceRepository repository;

    public AttendanceDAO(AttendanceRepository repository) {
        this.repository = repository;
    }

    // Insert attendance
    public AttendanceEntity saveAttendance(AttendanceEntity attendance) {
        return repository.save(attendance);
    }

    // Get all attendance records
    public List<AttendanceEntity> getAllAttendance() {
        return repository.findAll();
    }

    // Get attendance by ID
    public AttendanceEntity getAttendanceById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    // Delete attendance
    public void deleteAttendance(Long id) {
        repository.deleteById(id);
    }

    // Update attendance
    public AttendanceEntity updateAttendance(Long id, AttendanceEntity attendance) {

        AttendanceEntity oldData = repository.findById(id).orElseThrow();

        oldData.setStudentName(attendance.getStudentName());
        oldData.setStudentRollNumber(attendance.getStudentRollNumber());
        oldData.setCourseName(attendance.getCourseName());
        oldData.setSessionDate(attendance.getSessionDate());
        oldData.setAttendanceStatus(attendance.getAttendanceStatus());
        oldData.setSessionTopic(attendance.getSessionTopic());
        oldData.setTrainerName(attendance.getTrainerName());

        return repository.save(oldData);
    }
}