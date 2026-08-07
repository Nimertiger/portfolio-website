# Software Engineering Study Notes

## Expected Attributes of Good Software
- **Functionality & Performance**: Software should deliver required functionality and performance to the user.
- **Maintainability**: Should be easy to evolve to meet changing needs (does not mean easy to fix).
- **Dependability & Security**: Reliable, secure, and safe to use.
- **Efficiency**: Should not waste system resources such as memory and processor cycles.
- **Acceptability**: Understandable, usable, and compatible with other systems.

---

## Software Development Approaches
- **Plan-Driven**: Includes documentation, planning, and strong cost estimation.
- **Agile**: Incremental, iterative, and less rigid cost estimation.

---

## Factors Leading to Software Failure
- Increasing size
- Increasing complexity
- Increasing expectations
- Failure to use software engineering methods and techniques

---

## Software Engineering Application Types
- Stand-alone applications
- Interactive transaction-based systems
- Embedded control systems
- Batch processing systems
- Entertainment systems
- Systems for modeling and simulation
- Data collection systems
- Systems of systems

> Note: Web software is used and still evolving in the environment.

---

## IEEE Software Engineering Code of Ethics

Software engineers commit to making software engineering a beneficial and respected profession by upholding principles such as:
- Public interest
- Client and employer
- Product
- Judgment
- Management
- Profession
- Colleagues
- Self

*3333333333333333333333333333333333333333333333333333333333333333***MODELS***333333333333333333333333333333333333333333333333333333333



# Software Process Models — Complete Cheat Sheet

---

## 🔵 1. WATERFALL MODEL

### **Definition**
A plan‑driven, linear model with sequential phases  
(requirements → design → implementation → testing → maintenance).

### **Use When**
- Requirements are **stable, complete, well‑understood**
- System is **large, critical, or regulated**
- Heavy **documentation** is required
- Multiple teams need **strict coordination**

### **Avoid When**
- Requirements change frequently
- Customer needs early working versions
- Fast feedback is needed

### **Advantages**
- Clear structure 
- Easy to manage 
- Good for documentation‑heavy 

### **Disadvantages**
- Very inflexible  
- Late delivery of software  
- High risk 

### **Compare**
- vs **Incremental**: Waterfall is rigid; incremental is flexible  
- vs **Spiral**: Waterfall has no risk analysis; spiral is risk‑driven  
- vs **Agile**: Waterfal is plan‑driven; agile is adaptive  
- vs **V‑Model**: Both plan‑driven; V‑Model emphasizes testing

---

## 🟢 2. INCREMENTAL DEVELOPMENT

### **Definition**
Build the system in increments, each adding functionality.  
agile OR plan-drive

### **Use When**
- Requirements are **partially known**
- Customer wants **early working software**
- Frequent feedback is needed
- Want to reduce risk of big failure

### **Avoid When**
- System needs full architecture upfront
- Customer cannot give frequent feedback

### **Advantages**
- Early delivery of working software  
- Easier to get customer feedback  
- Lower risk
- Flexible 

### **Disadvantages**
- Requires good planning for increments  
- Architecture may degrade if not managed  

### **Compare**
- vs **Agile**: Agile = incremental + iterative + cultural practices  
- vs **Waterfall**: Incremental handles change; Waterfall doesn’t  
- vs **Integration & Configuration**: Incremental builds new code; reuse configures existing components

---

## 🟣 3. INTEGRATION & CONFIGURATION (REUSE‑ORIENTED)

### **Definition**
Build systems by configuring existing components (COTS, libraries, services).

### **Use When**
- Organization already has **existing systems**
- Want to **reduce cost and development time**
- System can be built mostly from **pre‑built components**

### **Avoid When**
- System requires heavy custom logic
- No suitable components exist

### **Advantages**
- Very fast development  
- Lower cost  
- Uses proven, tested components  
- Less coding required

### **Disadvantages**
- Limited by component capabilities  
- Hard to integrate incompatible components  
- restricted customization

### **Compare**
- vs **Incremental**: Incremental builds new increments; reuse configures existing ones  
- vs **Waterfall**: Reuse is flexible; Waterfall is rigid

---

## 🔴 4. V‑MODEL

### **Definition**
A plan‑driven extension of Waterfall where each development phase has a **matching testing phase**.

### **Use When**
- System is **safety‑critical** (medical, aviation, automotive)
- Requires strict **verification & validation**
- Requirements are **stable**
- Documentation is mandatory

### **Avoid When**
- Requirements change frequently
- Customer needs early prototypes

### **Advantages**
- Strong focus on testing  
- High reliability and quality

### **Disadvantages**
-  rigid  
- takes long time
- Costly to change requirements  
- Heavy documentation

### **Compare**
- vs **Waterfall**: V‑Model emphasizes testing more  
- vs **Agile**: V‑Model is rigid; Agile is flexible  
- vs **Spiral**: V‑Model is structured; Spiral is risk‑driven

---

## 🟠 5. SPIRAL MODEL

### **Definition**
A **risk‑driven**, iterative model with repeated cycles (spirals) focusing on **risk analysis**.

### **Use When**
- Project is **large, complex, high‑risk**
- Requirements are unclear
- Customer wants prototypes
- Risk management is essential

### **Avoid When**
- Project is small
- Team lacks risk‑analysis expertise
- Requirements are stable

### **Advantages**
- good for risk reduction  
- Flexible and iterative  
- Good for large, complex systems

### **Disadvantages**
- Expensive  
- Requires skilled risk analysts  
- Hard to manage  
- Not suitable for small projects

### **Compare**
- vs **Waterfall**: Spiral handles risk; Waterfall doesn’t  
- vs **Incremental**: Spiral is risk‑driven; Incremental is delivery‑driven  
- vs **Agile**: Spiral is formal; Agile is lightweight

---

## 🟡 6. AGILE DEVELOPMENT

### **Definition**
A flexible, adaptive approach with short iterations, frequent delivery, customer involvement, and minimal documentation.

### **Use When**
- Requirements change frequently  
- Customer is available for feedback  
- Team is small and co‑located  
- Fast delivery is needed

### **Avoid When**
- System is large, long‑lived, or regulated  
- Documentation is required  
- Team is distributed or inexperienced

### **Advantages**
- flexible  
- Fast delivery of working software  
- High customer satisfaction  
- Handles changing requirements well

### **Disadvantages**
- Weak documentation  
- Hard to scale to large systems  
- Requires experienced team  
- Hard to estimate cost and schedule

### **Compare**
- vs **Plan‑Driven**: Agile is adaptive; Plan‑Driven is predictive  
- vs **Incremental**: Agile = incremental + iterative + cultural practices

---

------------------------------------------------------------------------------------------------------------------------------------------------------
------------------------------------------------------------------------------------------------------------------------------------------------------
------------------------------------------------------------------------------ *** Requirement Engineering *** ---------------------------------------
------------------------------------------------------------------------------------------------------------------------------------------------------
------------------------------------------------------------------------------------------------------------------------------------------------------



Stakeholder types:

- End users
- System managers
- System owners
- External stakeholders


*** Function and non functional 

### Functional requirements
                                                                                                     
 
Statements of services the system should provide, how the                                                    
system should react to particular inputs and how the system                                                       
should behave in particular situations.                                                                 
                                                                                                     
 May state what the system should not do.                                                                        

 
###  Non functional requirements

 
Constraints on the services or functions offered by the system
such as timing constraints, constraints on the development
process, standards, etc.




# Non‑Functional Requirement Metrics

| **Property**   | **Measure** |
|----------------|-------------|
| **Speed**      | Processed transactions/second<br>User/event response time<br>Screen refresh time |

| **Size**       | Mbytes<br>Number of ROM chips |

| **Ease of Use** | Training time<br>Number of help frames |

| **Reliability** | Mean time to failure<br>Probability of unavailability<br>Rate of failure occurrence<br>Availability |

| **Robustness** | Time to restart after failure<br>Percentage of events causing failure<br>Probability of data corruption on failure |

| **Portability** | Percentage of target‑dependent statements<br>Number of target systems |



## Requirement Engineering process activities: 

- Elicitation 
- Analysis 
- validation 
- Management 





