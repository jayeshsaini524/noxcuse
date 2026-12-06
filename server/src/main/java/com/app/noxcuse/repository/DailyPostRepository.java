package com.app.noxcuse.repository;

import com.noxcuse.model.DailyPost;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Handles MongoDB CRUD operations for the DailyPost collection.
 */
@Repository
public interface DailyPostRepository extends MongoRepository<DailyPost, String> {
    
    /** Finds all posts for a specific user, ordered by timestamp descending. */
    List<DailyPost> findByUserIdOrderByTimestampDesc(String userId);

    /** Finds posts by user ID within a specific date range (for consistency check). */
    long countByUserIdAndTimestampBetween(String userId, LocalDateTime start, LocalDateTime end);
}
