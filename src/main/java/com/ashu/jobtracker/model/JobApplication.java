package com.ashu.jobtracker.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

@Entity
@Table(name = "job_applications")
public class JobApplication {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 120)
    @Column(nullable = false, length = 120)
    private String company;

    @NotBlank
    @Size(max = 120)
    @Column(nullable = false, length = 120)
    private String role;

    @Size(max = 120)
    private String location;

    @Size(max = 40)
    private String jobType;

    @Size(max = 80)
    private String salary;

    @Column(nullable = false, length = 30)
    private String status = "Applied";

    private LocalDate appliedDate = LocalDate.now();

    @Size(max = 120)
    private String recruiterName;

    @Size(max = 160)
    private String recruiterEmail;

    @Size(max = 500)
    private String jobUrl;

    @Size(max = 2000)
    @Column(length = 2000)
    private String notes;

    public JobApplication() {}

    @PrePersist
    void onCreate() {
        if (appliedDate == null) appliedDate = LocalDate.now();
        if (status == null || status.isBlank()) status = "Applied";
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getJobType() { return jobType; }
    public void setJobType(String jobType) { this.jobType = jobType; }
    public String getSalary() { return salary; }
    public void setSalary(String salary) { this.salary = salary; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDate getAppliedDate() { return appliedDate; }
    public void setAppliedDate(LocalDate appliedDate) { this.appliedDate = appliedDate; }
    public String getRecruiterName() { return recruiterName; }
    public void setRecruiterName(String recruiterName) { this.recruiterName = recruiterName; }
    public String getRecruiterEmail() { return recruiterEmail; }
    public void setRecruiterEmail(String recruiterEmail) { this.recruiterEmail = recruiterEmail; }
    public String getJobUrl() { return jobUrl; }
    public void setJobUrl(String jobUrl) { this.jobUrl = jobUrl; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}
