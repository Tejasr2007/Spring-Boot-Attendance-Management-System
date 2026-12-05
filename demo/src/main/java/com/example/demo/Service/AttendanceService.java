package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.AttendanceDAO;
import com.example.demo.model.AttendanceEntity;

@Service
public class AttendanceService {

    private final AttendanceDAO dao;

    public AttendanceService(AttendanceDAO dao) {
        this.dao = dao;
    }

    public AttendanceEntity addAttendance(AttendanceEntity attendance) {
        return dao.saveAttendance(attendance);
    }

    public List<AttendanceEntity> getAllAttendance() {
        return dao.getAllAttendance();
    }

    public AttendanceEntity getAttendanceById(Long id) {
        return dao.getAttendanceById(id);
    }

    public void deleteAttendance(Long id) {
        dao.deleteAttendance(id);
    }

    public AttendanceEntity updateAttendance(Long id, AttendanceEntity attendance) {
        return dao.updateAttendance(id, attendance);
    }
}