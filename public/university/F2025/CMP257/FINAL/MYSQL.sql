
ON DELETE SET NULL
ON UPDATE CASCADE


-------------------



FOREIGN KEY (KEY) REFERENCES PARENT(KEY) 
OR 
IN LINE: VAR INT REFERENCES PARENT(VAR)

--------------------

PRIMARY KEY 


CONSTRAINT PRIMARY KEY (COLA, COLB)
OR
PRIMARY KEY (COLA, 7UP)
---------------------------

CHECK

IN LINE: GRADE INT CHECK(GRADE > 0)
OR
CONSTRAINT CONSTRAINT_NAME CHECK(GRADE > 0)
OR
CHECK(GRADE > 0)

---------------------------

UNIQUE

EMAIL VARCHAR(50) UNIQUE
OR
CONSTRAINT CONSTRAINT_NAME UNIQUE(EMAIL,NAME)
------------------------------------------
ALTER

Add a new column
• ALTER TABLE faculty ADD (email varchar(50));
• Modify an existing column definition
• ALTER TABLE faculty MODIFY email varchar(100);
• Drop a column
• ALTER TABLE faculty DROP COLUMN email;
• Define a constraint
• ALTER TABLE faculty MODIFY email varchar(50) NOT NULL;
• ALTER TABLE faculty ADD CONSTRAINT REF_FK FOREIGN KEY (dept_name) REFERENCES
Department(deptName);
• ALTER TABLE faculty ADD FOREIGN KEY (dept_name) REFERENCES Department(deptName);
• ALTER TABLE faculty ADD UNIQUE (email)


The DROP table statement is used to remove a table from the
database schema.
DROP TABLE faculty


++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
********
INSERT** 
********


INSERT INTO faculty VALUES ('abc', 'John', 'Smith', 'CMP', 100000);


-------------
DELETE 


DELETE FROM faculty WHERE depName = ‘CMP’;
• DELETE FROM faculty WHERE salary > 100000;
• DELETE FROM faculty;

UPDATE 

Example:
• UPDATE faculty SET salary = 70000, depName = ‘COE’;
• UPDATE faculty SET salary = 70000, depName = ‘COE’ WHERE depName =
‘CMP’;
• UPDATE faculty SET salary = 70000 WHERE depName = ‘CMP’;

------------

IMPORTANT


-- sorting results in ascending
SELECT firstName, lastName, depName
FROM faculty
ORDER BY firstName;


-- sorting results in descending order
SELECT firstName, lastName, depName
FROM faculty
ORDER BY firstName DESC;


-- order by with ties
SELECT *
FROM faculty
WHERE salary > 60000
ORDER BY firstName, lastName;

SELECT *
FROM faculty
WHERE depName IN ('CMP', 'COE', 'CVE');



UPDATE faculty
SET startDate = '2015-09-01'
WHERE startDate IS NULL;
SELECT *
FROM faculty
WHERE salary IS NULL;
DELETE FROM faculty
WHERE startDate IS NULL;

--pattern matching using LIKE
SELECT *
FROM faculty
WHERE lastName LIKE '%on%';


-- GROUP BY to find number of faculty in each department
SELECT depName, COUNT(*) AS faculty_count
FROM faculty
GROUP BY depName;

-- filtering groups
SELECT depName, avg(salary)
FROM faculty
WHERE depName LIKE 'C%'
GROUP BY depName
HAVING avg(salary) > 80000 ;


-- filtering groups
SELECT depName, avg(salary)
FROM faculty
WHERE depName LIKE 'C%'
GROUP BY depName
HAVING avg(salary) > 80000 ;


---------------------------------------
B

use practise;

select   Student.student_id,Student.student_name, Enrollment.dept_code, Enrollment.course_numb
from Student,Enrollment
where (Student.student_id = Enrollment.student_id )
 and(Enrollment.course_numb = 257 and Enrollment.dept_code = "CMP")


----------------------------------------

C

use practise;

 
 
select dept_code,course_numb, COUNT(*) as c
	from Enrollment 
group by dept_code,course_numb;


`




-----------------------------------------

D


use practise;

 
 
select avg(e.grade) as average 
from Enrollment as e, Student as s
where(s.student_id = e.student_id ) and (s.dept_code = 'COE')





----------------------------------------
E


use practise;

 
 
select s.dept_code, avg(e.grade) as average_grade 
from Enrollment as e, Student as s
where(s.student_id = e.student_id ) 

group by s.dept_code



