DELIMITER $$
CREATE PROCEDURE sp_DeleteStaff(IN p_UserId INT)
BEGIN
  DECLARE v_exists INT DEFAULT 0;
  SELECT COUNT(*) INTO v_exists FROM system_users WHERE UserId = p_UserId;

  IF v_exists = 0 THEN
    SELECT 0 AS success, 'User not found.' AS message;
  ELSE
    DELETE FROM system_users WHERE UserId = p_UserId;
    SELECT 1 AS success, 'User deleted successfully.' AS message;
  END IF;
END$$
DELIMITER ;
