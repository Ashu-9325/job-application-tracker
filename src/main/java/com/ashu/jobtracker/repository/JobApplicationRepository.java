package com.ashu.jobtracker.repository;

import com.ashu.jobtracker.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
    @Query("""
        SELECT j FROM JobApplication j
        WHERE (:status IS NULL OR :status = '' OR j.status = :status)
          AND (:search IS NULL OR :search = ''
               OR LOWER(j.company) LIKE LOWER(CONCAT('%', :search, '%'))
               OR LOWER(j.role) LIKE LOWER(CONCAT('%', :search, '%')))
        ORDER BY j.appliedDate DESC, j.id DESC
        """)
    List<JobApplication> search(@Param("status") String status, @Param("search") String search);

    long countByStatus(String status);
}
