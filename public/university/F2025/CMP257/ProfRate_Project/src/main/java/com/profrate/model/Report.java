package com.profrate.model;

import java.sql.Timestamp;

public class Report {
    private int reportId;
    private int reviewId;
    private int userId;
    private String reason;
    private Timestamp reportDate;

    public Report() {}

    public Report(int reportId, int reviewId, int userId, String reason, Timestamp reportDate) {
        this.reportId = reportId;
        this.reviewId = reviewId;
        this.userId = userId;
        this.reason = reason;
        this.reportDate = reportDate;
    }

    // Getters & Setters
    public int getReportId() { return reportId; }
    public void setReportId(int reportId) { this.reportId = reportId; }

    public int getReviewId() { return reviewId; }
    public void setReviewId(int reviewId) { this.reviewId = reviewId; }

    public int getUserId() { return userId; }
    public void setUserId(int userId) { this.userId = userId; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public Timestamp getReportDate() { return reportDate; }
    public void setReportDate(Timestamp reportDate) { this.reportDate = reportDate; }
}
